import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Home, BookOpen, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-black text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold font-mono text-primary">KANACHECKER</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="flex items-center space-x-2 hover:text-primary transition-colors"
            >
              <Home size={20} />
              <span>Home</span>
            </Link>
            <Link
              to="/hiragana-chart"
              className="flex items-center space-x-2 hover:text-primary transition-colors"
            >
              <BookOpen size={20} />
              <span>Hiragana Chart</span>
            </Link>
            <Link
              to="/katakana-chart"
              className="flex items-center space-x-2 hover:text-secondary transition-colors"
            >
              <BookOpen size={20} />
              <span>Katakana Chart</span>
            </Link>
            <Link
              to="/leaderboard"
              className="flex items-center space-x-2 hover:text-primary transition-colors"
            >
              <Users size={20} />
              <span>Leaderboard</span>
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <User size={20} />
                  <span className="font-medium">{user.username}</span>
                  <span className="ml-2 px-2 py-1 bg-primary rounded text-sm">
                    Score: {user.score}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-primary transition-colors"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 bg-primary rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex flex-wrap gap-4">
          <Link to="/" className="text-sm hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/hiragana-chart" className="text-sm hover:text-primary transition-colors">
            Hiragana
          </Link>
          <Link to="/katakana-chart" className="text-sm hover:text-secondary transition-colors">
            Katakana
          </Link>
          <Link to="/leaderboard" className="text-sm hover:text-primary transition-colors">
            Leaderboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
