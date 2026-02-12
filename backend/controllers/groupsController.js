import supabase from "../supabase.js";

export async function getGroups(req, res) {
  const { data, error } = await supabase
    .from('groups')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
}

export async function createGroup(req, res, next) {
  try {
    const { name } = req.body;

    if (!name || name.trim() === "") {
      throw { status: 400, message: "El nombre del grupo es requerido" };
    }

    const { data, error } = await supabase
      .from('groups')
      .insert([{ name }])
      .select()
      .single();

    if (error) {
      throw { status: 500, message: error.message };
    }

    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

export async function getRandomWord(req, res, next) {
  try {
    const { id } = req.params;

    const { data: words, error } = await supabase
      .from('words')
      .select('word')
      .eq('group_id', id);

    if (error) {
      throw { status: 500, message: error.message };
    }

    if (!words || words.length === 0) {
      throw { status: 404, message: "No se encontraron palabras para este grupo" };
    }

    const randomIndex = Math.floor(Math.random() * words.length);
    const randomWord = words[randomIndex].word;

    res.json({ word: randomWord });
  }
  catch (err) {
    next(err);
  }
}

export async function getGroupsWithCount(req, res, next) {
  try {
    const { data, error } = await supabase
      .from('groups')
      .select(`
        id,
        name,
        words(count)
      `)
      .order('created_at');

    if (error) {
      throw { status: 500, message: error.message };
    }

    res.json(data);
  } catch (err) {
    next(err);
  }
}