import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { kanaAPI } from '../services/api';
import type { KanaCharacter } from '../types';

export default function KanaChart() {
  const { type } = useParams<{ type: 'hiragana' | 'katakana' }>();
  const [characters, setCharacters] = useState<KanaCharacter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacters();
  }, [type]);

  const loadCharacters = async () => {
    try {
      const data = type === 'hiragana'
        ? await kanaAPI.getHiragana()
        : await kanaAPI.getKatakana();
      setCharacters(data);
    } catch (error) {
      console.error('Failed to load characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const isPrimary = type === 'hiragana';
  const colorClass = isPrimary ? 'primary' : 'secondary';
  const bgColorClass = isPrimary ? 'bg-primary' : 'bg-secondary';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading characters...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-6xl font-bold text-${colorClass} mb-4 capitalize font-jp`}>
            {type} Chart
          </h1>
          <p className="text-xl text-gray-600">
            Complete reference for all {type} characters
          </p>
          <div className="mt-6 inline-block">
            <span className={`${bgColorClass} text-white px-6 py-2 rounded-full text-lg font-medium`}>
              {characters.length} Characters
            </span>
          </div>
        </div>

        {/* Character Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {characters.map((char) => (
            <div
              key={char.char_id}
              className="kana-card group"
            >
              <div className="kana-character group-hover:scale-110 transition-transform">
                {char.character}
              </div>
              <div className="romanization">
                {char.romanization}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {char.char_id}
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              About {type === 'hiragana' ? 'Hiragana' : 'Katakana'}
            </h2>
            {type === 'hiragana' ? (
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>Hiragana (ひらがな)</strong> is one of the three writing systems used in Japanese, alongside katakana and kanji.
                </p>
                <p>
                  It is primarily used for native Japanese words, grammatical elements, and particles. Hiragana has a rounded, flowing appearance.
                </p>
                <p>
                  The basic hiragana consists of 46 characters representing different syllables, with additional variations created using dakuten (゛) and handakuten (゜) marks.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>Katakana (カタカナ)</strong> is another phonetic writing system used in Japanese, similar to hiragana but with different uses.
                </p>
                <p>
                  It is primarily used for foreign words (loanwords), foreign names, onomatopoeia, and for emphasis. Katakana has a more angular, sharp appearance.
                </p>
                <p>
                  Like hiragana, katakana consists of 46 basic characters with additional variations using dakuten (゛) and handakuten (゜) marks.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
