import { Link } from "react-router";
import { PenSquare, Trash2 } from "lucide-react";
import { formatDate } from "../libs/utils";

export const NoteCard = ({ note, onDelete }) => {
  return (
    <Link
      to={`/note/${note._id}`}
      className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00FF9D]"
    >
      <div className="card-body">
        <h3 className="card-title text-base-content">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content/60"> {formatDate(note.createdAt)} </span>
          <div className="flex items-center gap-1">
            <PenSquare className="size-4" /> <button
              type="button"
              onClick={(e) => {
                e.preventDefault(); // Prevent link redirect
                onDelete(note._id);
              }}
              className="btn btn-ghost btn-xs text-error"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};