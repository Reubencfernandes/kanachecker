import { useState, useEffect } from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
import { leaderboardAPI } from '../services/api';
import type { User } from '../types';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const data = await leaderboardAPI.getTopUsers(20);
      setUsers(data);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="text-yellow-500" size={32} />;
      case 2:
        return <Medal className="text-gray-400" size={32} />;
      case 3:
        return <Award className="text-orange-600" size={32} />;
      default:
        return <span className="text-2xl font-bold text-gray-600">#{rank}</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">Leaderboard</h1>
          <p className="text-xl text-gray-600">
            Top KanaChecker learners worldwide
          </p>
        </div>

        {/* Top 3 Podium */}
        {users.length >= 3 && (
          <div className="max-w-4xl mx-auto mb-12">
            <div className="grid grid-cols-3 gap-4 items-end">
              {/* Second Place */}
              <div className="card p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Medal className="text-gray-400" size={48} />
                </div>
                <div className="text-3xl font-jp mb-2">🥈</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{users[1].username}</h3>
                <p className="text-3xl font-bold text-secondary">{users[1].score}</p>
                <p className="text-sm text-gray-600">points</p>
              </div>

              {/* First Place */}
              <div className="card p-8 text-center transform scale-110 shadow-2xl">
                <div className="mb-4 flex justify-center">
                  <Trophy className="text-yellow-500" size={56} />
                </div>
                <div className="text-4xl font-jp mb-2">🏆</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{users[0].username}</h3>
                <p className="text-4xl font-bold text-primary">{users[0].score}</p>
                <p className="text-sm text-gray-600">points</p>
              </div>

              {/* Third Place */}
              <div className="card p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Award className="text-orange-600" size={48} />
                </div>
                <div className="text-3xl font-jp mb-2">🥉</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{users[2].username}</h3>
                <p className="text-3xl font-bold text-orange-600">{users[2].score}</p>
                <p className="text-sm text-gray-600">points</p>
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard */}
        <div className="max-w-4xl mx-auto">
          <div className="card overflow-hidden">
            <div className="bg-black text-white px-6 py-4">
              <h2 className="text-2xl font-bold">Rankings</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {users.map((user, index) => (
                <div
                  key={user.id}
                  className={`px-6 py-4 flex items-center space-x-6 ${
                    currentUser?.id === user.id ? 'bg-primary/10' : 'hover:bg-gray-50'
                  } transition-colors`}
                >
                  {/* Rank */}
                  <div className="w-16 flex justify-center">
                    {getRankIcon(index + 1)}
                  </div>

                  {/* User Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                      <span>{user.username}</span>
                      {currentUser?.id === user.id && (
                        <span className="text-sm bg-primary text-white px-2 py-1 rounded">You</span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900">{user.score}</p>
                    <p className="text-sm text-gray-600">points</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {users.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No users yet. Be the first to start learning!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
