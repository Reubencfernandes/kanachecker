import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Trophy, TrendingUp } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary via-pink-500 to-purple-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold font-mono mb-4">KANACHECKER</h1>
          <p className="text-2xl font-light mb-8">Master Japanese Hiragana & Katakana</p>
          <div className="flex justify-center space-x-8 text-5xl font-jp">
            <span className="animate-bounce">あ</span>
            <span className="animate-bounce delay-100">い</span>
            <span className="animate-bounce delay-200">う</span>
            <span className="animate-bounce delay-300">カ</span>
            <span className="animate-bounce delay-400">キ</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {user ? (
          <>
            {/* User Dashboard */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Welcome back, {user.username}!
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="card p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Trophy className="text-primary" size={32} />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Your Score</p>
                      <p className="text-3xl font-bold text-gray-900">{user.score}</p>
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-secondary/10 rounded-lg">
                      <TrendingUp className="text-secondary" size={32} />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Keep Learning</p>
                      <p className="text-xl font-bold text-gray-900">Practice Daily</p>
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <BookOpen className="text-purple-600" size={32} />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Study Material</p>
                      <p className="text-xl font-bold text-gray-900">2 Kana Sets</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Practice Selection */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Choose Your Practice
              </h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Link
                  to="/test/hiragana"
                  className="group card p-12 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-8xl font-jp mb-6 group-hover:scale-110 transition-transform">
                    あ
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Hiragana</h3>
                  <p className="text-gray-600 mb-6">Practice basic Japanese syllabary</p>
                  <button className="btn-primary w-full">Start Practice</button>
                </Link>

                <Link
                  to="/test/katakana"
                  className="group card p-12 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-8xl font-jp mb-6 group-hover:scale-110 transition-transform">
                    ア
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Katakana</h3>
                  <p className="text-gray-600 mb-6">Practice katakana characters</p>
                  <button className="btn-secondary w-full">Start Practice</button>
                </Link>
              </div>
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto text-center py-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Please Login First</h2>
            <p className="text-xl text-gray-600 mb-8">
              Create an account or sign in to start practicing Japanese Kana characters
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/login" className="btn-primary px-8 py-3">
                Login
              </Link>
              <Link to="/register" className="btn-secondary px-8 py-3">
                Create Account
              </Link>
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Why Use KanaChecker?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="text-6xl font-jp mb-4">📚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Complete Coverage</h3>
              <p className="text-gray-600">
                Learn all Hiragana and Katakana characters including dakuten and combinations
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your learning progress with a scoring system and leaderboard
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fast & Modern</h3>
              <p className="text-gray-600">
                Clean, modern interface built with the latest web technologies
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
