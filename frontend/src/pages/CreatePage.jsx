import { ArrowLeftIcon } from "lucide-react"
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router"
import api from "../libs/axios";
import Navbar from "../components/Navbar";

export const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = "Title is required";
    if (!content.trim()) nextErrors.content = "Content is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await api.post("/notes", { title, content });
      if (response.status !== 201) {
        throw new Error("Failed to create note");
      }

      toast.success("Note created successfully");
      setTitle("");
      setContent("");
      navigate("/");
    } catch (error) {
      console.error("Error creating note:", error);
      if (error?.response?.status === 429) {
        toast.error("Too many requests, please try again later.");
      } else {
        toast.error("Error creating note");
      }
    }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="btn btn-ghost mt-4">
          <ArrowLeftIcon className="size-5" />
          Back to Notes
        </Link>


        <div className="card bg-base-100">
          <div className="card-body">
            <h2 className="card-title">Create Note Page</h2>
            <form onSubmit={handleSubmit} >
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note Title"
                  className="input input-bordered w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                {errors.title && <span className="text-error text-sm mt-1">{errors.title}</span>}
              </div>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here.."
                  className="textarea textarea-bordered w-full h-32"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>
                {errors.content && <span className="text-error text-sm mt-1">{errors.content}</span>}
              </div>
              <div className="card-actions justify-end">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Creating..." : "Create Note"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  )
}
