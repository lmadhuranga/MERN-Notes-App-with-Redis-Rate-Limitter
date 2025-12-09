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
  const [errors, setErrors] = useState({});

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

  const handleSave = async () => {
    const nextErrors = {};
    if (!note?.title?.trim()) nextErrors.title = "Title is required";
    if (!note?.content?.trim()) nextErrors.content = "Content is required";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      setSaving(true);
      const response = await api.put(`/notes/${id}`, {
        title: note.title,
        content: note.content,
      });
      if (response.status !== 200) {
        throw new Error("Failed to save note");
      }
      toast.success("Note saved successfully");
    } catch (error) {
      console.error("Error saving note:", error);
      if (error?.response?.status === 429) {
        toast.error("Too many requests, please try again later.");
      } else {
        toast.error("Error saving note");
      }
    } finally {
      setSaving(false);
    }
  }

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
          <div className="cardbg-base-100 ">
            <div className="card-body space-">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full mb-4"
                  value={note?.title || ""}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
                {errors.title && <span className="text-error text-sm mt-1">{errors.title}</span>}
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  className="textarea input-bordered w-full h-32"
                  value={note?.content || ""}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
                {errors.content && <span className="text-error text-sm mt-1">{errors.content}</span>}
              </div>
            </div>
          </div>

          <div className="card-actions justify-end">
            <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NoteDetailsPage;
