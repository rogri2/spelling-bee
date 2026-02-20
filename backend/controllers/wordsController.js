import supabase from "../supabase.js";
import xlsx from "xlsx";

export async function createWord(req, res, next) {
  try {
    const { word, group_id } = req.body;

    if (!group_id || !word || word.trim() === "") {
      throw { status: 400, message: "El grupo y la palabra son requeridos" };
    }

    const { data, error } = await supabase
      .from('words')
      .insert([{ word, group_id }])
      .select()
      .single();

    if (error) {
      throw { status: 500, message: error.message };
    }

    res.status(201).json(data);
  }
  catch (err) {
    next(err);
  }
}

export async function getWordsByGroup(req, res, next) {
  try {
    const { group_id } = req.params;

    const { data, error } = await supabase
      .from('words')
      .select('*')
      .eq('group_id', group_id);

    if (error) {
      throw { status: 500, message: error.message };
    }

    res.json(data);
  }
  catch (err) {
    next(err);
  }
}

export async function uploadWordsFromExcel(req, res, next) {
  try {
    const userId = req.user.id;
    const { group_id } = req.body;

    const { data: group } = await supabase
      .from("groups")
      .select("*")
      .eq("id", group_id)
      .eq(" user_id", userId)
      .single();

    if (!group) {
      return res.status(403).json({
        message: "No autorizado para este grupo"
      });
    }

    if (!group_id) {
      throw { status: 400, message: "El grupo es requerido" };
    }

    if (!req.file) {
      throw { status: 400, message: "Archivo Excel es requerido" };
    }

    const workbook = xlsx.read(req.file.buffer);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);

    if (rows.length === 0 || !rows[0].word) {
      throw { status: 400, message: "El archivo Excel debe tener una columna 'word' con las palabras" };
    }

    const cleanWords = rows
      .map(r => r.word?.toString().trim().toUpperCase())
      .filter(Boolean);

    if (!cleanWords.length) {
      throw { status: 400, message: "No se encontraron palabras validas en el archivo ❌" }
    }

    const uniqueWords = [...new Set(cleanWords)]

    const { data: existingWords, error: fetchError } = await supabase
      .from("words").
      select("word")
      .eq("group_id", group_id);

    if (fetchError) {
      throw { status: 500, message: fetchError.message }
    }

    const existingSet = new Set(existingWords.map(w => w.word.toUpperCase()));

    const newWords = uniqueWords.filter(word => !existingSet.has(word));
    const skipped = uniqueWords.length - newWords.length;

    if (!newWords.length) {
      return res.json({
        inserted: 0,
        skipped
      })
    }

    const { error: insertError } = await supabase
      .from("words")
      .insert(newWords.map(word => ({ word, group_id })));

    if (insertError) {
      throw { status: 500, message: insertError.message }
    }

    res.json({
      inserted: newWords.length,
      skipped
    })
  } catch (err) {
    next(err);
  }
}