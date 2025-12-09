import { Link, useNavigate } from "react-router"
import { PlusIcon, LogOutIcon, UserPlusIcon, LogInIcon } from "lucide-react"
import { useAuth } from "../context/AuthContext"
const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  }

  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="  mx-auto max-w-6l p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary font-moni tracking-tight">
            Think Board
          </h1>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-base-content/70">{user?.email}</span>
              <Link to="/create" className="btn btn-primary">
                <PlusIcon className="size-5" />
                <span>New Note</span>
              </Link>
              <button className="btn btn-ghost" onClick={handleLogout}>
                <LogOutIcon className="size-5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="btn btn-ghost">
                <LogInIcon className="size-5" />
                <span>Login</span>
              </Link>
              <Link to="/register" className="btn btn-primary">
                <UserPlusIcon className="size-5" />
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
