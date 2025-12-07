export const getAllNotes = (req, res) => {
  res.status(200).send("You just hit the notes endpoint !");
}

export const createNote = (req, res) => {
  res.status(201).send("Note created successfully!");
}

export const deleteNote = (req, res) => {
  const noteId = req.params.id;
  res.status(200).send(`Note with ID ${noteId} deleted successfully!`);
}

export const updateNote = (req, res) => {
  const noteId = req.params.id;
  res.status(200).send(`Note with ID ${noteId} updated successfully!`);
}
