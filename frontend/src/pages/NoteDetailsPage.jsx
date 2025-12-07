import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import api from "../libs/axios";
import { ArrowLeftIcon, Trash2Icon } from "lucide-react";
import { LoaderIconCmp } from "../components/LoaderIconCmp";

export const NoteDetailsPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch note
  useEffect(() => {
    const fetchNote = async (noteId) => {
      setLoading(true);
      try {
        const res = await api.get(`/notes/${noteId}`);
        setNote(res.data);
      } catch (error) {
        if (error?.response?.status === 429) {
          toast.error("Too many requests, please try again later.");
        } else {
          console.error("Error fetching note:", error);
          toast.error("Failed to load note.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNote(id);
  }, [id]);

  // Delete handler
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      setSaving(true);
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error("Failed to delete note");
    } finally {
      setSaving(false);
    }
  };

  // If note not found
  if (loading) {
    return <LoaderIconCmp />
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Notes
            </Link>

            <button
              onClick={handleDelete}
              disabled={saving}
              className="btn btn-error btn-outline"
            >
              <Trash2Icon className="h-5 w-5" />
              {saving ? "Deleting..." : "Delete Note"}
            </button>
          </div>

          {/* Note Content */}
          <div className="bg-base-100 rounded-lg shadow p-6 space-y-4">
            <h1 className="text-3xl font-bold">{note?.title}</h1>
            <p className="text-base-content/70 whitespace-pre-wrap">
              {note?.content}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NoteDetailsPage;