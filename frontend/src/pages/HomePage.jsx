import { useEffect, useState } from "react";
import Navbar from "../components/Navbar"
import toast from "react-hot-toast"
import RateLimitedUi from "../components/RateLimitedUi";
import { NoteCard } from "../components/NoteCard";
import api from "../libs/axios";
import NotesNotFound from "../components/NoteNotFound";


export const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      try {
        const response = await api.get("/notes");
        setNotes(response.data);
        setIsRateLimited(false);
      } catch (error) {
        if (error?.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          console.error("Error fetching notes:", error);
          toast.error("Error fetching notes");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const handleDelete = async (noteId) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return

    try {
      await api.delete(`/notes/${noteId}`);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== noteId));
      toast.success("Note deleted successfully");
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error("Error deleting note");
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      {isRateLimited && <RateLimitedUi />}

      <div className="max-w-7xl max-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}

        {!loading && notes.length === 0 && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => <NoteCard key={note._id} id={note._id} note={note} onDelete={handleDelete} />)}
          </div>
        )}
      </div>
    </div>
  )
}