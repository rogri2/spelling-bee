import supabase from "../supabase.js";

export async function getGroups(req, res) {
  const userId = req.user.id;
  const { data, error } = await supabase
    .from('groups')
    .select('*')
    .eq("user_id", userId)
    .order('created_at', { ascending: true });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
}

export async function createGroup(req, res, next) {
  try {
    const { name } = req.body;
    const userId = req.user.id;

    if (!userId) throw { status: 500, message: "Se necesita iniciar sesion" }

    if (!name || name.trim() === "") {
      throw { status: 400, message: "El nombre del grupo es requerido" };
    }

    const { data, error } = await supabase
      .from('groups')
      .insert({
        name,
        user_id: userId,
      })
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
    const userId = req.user.id;
    const { groupId } = req.params;

    const { data: words, error } = await supabase
      .from('words')
      .select(`
          word,
          groups!inner (
          id, user_id
          )
        `)
      .eq('group_id', groupId)
      .eq("groups.user_id", userId);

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