import Note from '../models/Note.js';

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.log(`msg_ in getAllNotes`, error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const getNoteById = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findOne({ _id: noteId, user: req.userId });
    if(!note){
      return res.status(404).json({message:'Note not found!'})
    }
    res.json(note)
  } catch (error) {
    console.log(`msg_ in getAllNotes`, error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content, user: req.userId });
    const savedNote = await note.save();
    res.status(201).json({ message: "Note created successfully", note: savedNote });
  } catch (error) {
    console.log(`msg_ in createNote`, error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const deleteNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const deltedNote = await Note.findOneAndDelete({ _id: noteId, user: req.userId });
    if (!deltedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    return res.json({ message: "Note deleted successfully !" });
  } catch (error) {
    console.log(`msg_ in deleteNote`, error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const updateNote = async (req, res) => {

  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { title, content }, { new: true });
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note updated successfully", note: updatedNote });
  } catch (error) {
    console.log(`error updateNote`, error);
    res.status(500).json({ message: "Internal server error" });
  }
}
