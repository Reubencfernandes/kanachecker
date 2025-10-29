import { Link } from 'react-router-dom';
import { User as UserIcon, Trophy, Mail, Calendar, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please login to view your profile</h2>
          <Link to="/login" className="btn-primary">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="card p-8 mb-8">
            <div className="flex items-center space-x-6 mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center">
                <UserIcon size={48} className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{user.username}</h1>
                <p className="text-gray-600 flex items-center space-x-2">
                  <Mail size={16} />
                  <span>{user.email}</span>
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-primary to-pink-500 text-white p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-2">
                  <Trophy size={24} />
                  <span className="text-lg font-medium">Total Score</span>
                </div>
                <p className="text-5xl font-bold">{user.score}</p>
                <p className="text-sm opacity-90 mt-2">Correct answers</p>
              </div>

              <div className="bg-gradient-to-br from-secondary to-blue-500 text-white p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-2">
                  <TrendingUp size={24} />
                  <span className="text-lg font-medium">Progress</span>
                </div>
                <p className="text-3xl font-bold">Keep Going!</p>
                <p className="text-sm opacity-90 mt-2">Practice more to improve</p>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-2">
                  <Calendar size={24} />
                  <span className="text-lg font-medium">Account</span>
                </div>
                <p className="text-2xl font-bold">Member</p>
                <p className="text-sm opacity-90 mt-2">Active learner</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/test/hiragana" className="card p-6 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Practice Hiragana</h3>
              <p className="text-gray-600 mb-4">Continue learning Japanese basic characters</p>
              <div className="text-6xl font-jp text-center my-4">あいうえお</div>
              <button className="btn-primary w-full">Start Practice</button>
            </Link>

            <Link to="/test/katakana" className="card p-6 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Practice Katakana</h3>
              <p className="text-gray-600 mb-4">Master katakana characters</p>
              <div className="text-6xl font-jp text-center my-4">アイウエオ</div>
              <button className="btn-secondary w-full">Start Practice</button>
            </Link>
          </div>

          {/* Learning Tips */}
          <div className="mt-8 card p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Learning Tips</h2>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📖</span>
                <div>
                  <h3 className="font-bold mb-1">Practice Daily</h3>
                  <p>Consistent daily practice is more effective than long, irregular sessions.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">✍️</span>
                <div>
                  <h3 className="font-bold mb-1">Write It Down</h3>
                  <p>Writing characters by hand helps reinforce memory and recognition.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <h3 className="font-bold mb-1">Focus on Accuracy</h3>
                  <p>It's better to answer slowly and correctly than quickly and incorrectly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
