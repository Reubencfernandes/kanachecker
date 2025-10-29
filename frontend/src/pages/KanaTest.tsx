import { useState, useEffect, FormEvent } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { kanaAPI, authAPI } from '../services/api';
import type { KanaCharacter } from '../types';

export default function KanaTest() {
  const { type } = useParams<{ type: 'hiragana' | 'katakana' }>();
  const { user } = useAuth();
  const [currentCharacter, setCurrentCharacter] = useState<KanaCharacter | null>(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(user?.score || 0);

  useEffect(() => {
    if (type) {
      loadRandomCharacter();
    }
  }, [type]);

  const loadRandomCharacter = async () => {
    try {
      if (type) {
        const character = await kanaAPI.getRandomCharacter(type);
        setCurrentCharacter(character);
        setFeedback(null);
        setAnswer('');
      }
    } catch (error) {
      console.error('Failed to load character:', error);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentCharacter || !answer.trim()) return;

    setLoading(true);

    const isCorrect = answer.trim().toLowerCase() === currentCharacter.romanization.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) {
      try {
        const updatedUser = await authAPI.updateScore();
        setScore(updatedUser.score);
        // Wait a bit before loading next character
        setTimeout(() => {
          loadRandomCharacter();
        }, 1500);
      } catch (error) {
        console.error('Failed to update score:', error);
      }
    }

    setLoading(false);
  };

  const handleTryAgain = () => {
    setFeedback(null);
    setAnswer('');
  };

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!type || (type !== 'hiragana' && type !== 'katakana')) {
    return <Navigate to="/" />;
  }

  const isPrimary = type === 'hiragana';
  const colorClass = isPrimary ? 'primary' : 'secondary';

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 capitalize">
            {type} Practice
          </h1>
          <div className="flex justify-center items-center space-x-8">
            <div className="card px-6 py-3">
              <p className="text-gray-600 text-sm">Your Score</p>
              <p className={`text-3xl font-bold text-${colorClass}`}>{score}</p>
            </div>
            <div className="card px-6 py-3">
              <p className="text-gray-600 text-sm">Character Type</p>
              <p className="text-2xl font-bold text-gray-900">{type}</p>
            </div>
          </div>
        </div>

        {/* Main Test Area */}
        <div className="max-w-2xl mx-auto">
          <div className="card p-12">
            {currentCharacter && (
              <>
                {/* Character Display */}
                <div className="text-center mb-12">
                  <div className="inline-block p-8 bg-gray-50 rounded-2xl mb-4">
                    <div className="text-9xl font-jp font-bold text-gray-900">
                      {currentCharacter.character}
                    </div>
                  </div>
                  <p className="text-xl text-gray-600">
                    What is the romanization of this character?
                  </p>
                </div>

                {/* Feedback */}
                {feedback && (
                  <div
                    className={`mb-8 p-6 rounded-xl flex items-center justify-center space-x-4 ${
                      feedback === 'correct'
                        ? `bg-green-50 border-2 border-green-500 text-green-800`
                        : `bg-red-50 border-2 border-red-500 text-red-800`
                    }`}
                  >
                    {feedback === 'correct' ? (
                      <>
                        <CheckCircle size={32} />
                        <div>
                          <p className="text-2xl font-bold">Correct!</p>
                          <p className="text-lg">
                            {currentCharacter.character} = {currentCharacter.romanization}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <XCircle size={32} />
                        <div>
                          <p className="text-2xl font-bold">Try Again!</p>
                          <p className="text-lg">
                            The correct answer is: {currentCharacter.romanization}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Answer Form */}
                {!feedback && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <input
                        type="text"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        className="input-field text-center text-2xl font-medium"
                        placeholder="Enter romanization (e.g., a, ka, shi)"
                        autoFocus
                        disabled={loading}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading || !answer.trim()}
                      className={`w-full ${isPrimary ? 'btn-primary' : 'btn-secondary'} py-4 text-lg disabled:opacity-50`}
                    >
                      {loading ? 'Checking...' : 'Submit Answer'}
                    </button>
                  </form>
                )}

                {/* Action Buttons After Feedback */}
                {feedback && (
                  <div className="space-y-4">
                    {feedback === 'incorrect' && (
                      <button
                        onClick={handleTryAgain}
                        className={`w-full ${isPrimary ? 'btn-primary' : 'btn-secondary'} py-4 text-lg flex items-center justify-center space-x-2`}
                      >
                        <RefreshCw size={20} />
                        <span>Try Again</span>
                      </button>
                    )}
                    <button
                      onClick={loadRandomCharacter}
                      className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-4 px-6 rounded-lg transition-colors duration-200 text-lg"
                    >
                      Next Character
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Quick Tips */}
          <div className="mt-8 card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Tips:</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Type the romanization exactly as it sounds (e.g., "shi" not "si")</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Each correct answer increases your score by 1 point</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Practice regularly to improve your recognition speed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
