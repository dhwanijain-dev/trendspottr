import React, { useState } from 'react';
import { Trophy, Award, RotateCcw, Share } from 'lucide-react';

interface GameOverProps {
  streak: number;
  bestStreak: number;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ streak, bestStreak, onRestart }) => {
  const [loading, setLoading] = useState(false);

  const shareResult = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/share-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score: streak }),
      });

      const data = await res.json();
      if (data.status === "success") {
        alert(`✅ Score shared! View post: ${data.postUrl}`);
      } else {
        alert(`⚠️ ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Could not share score.");
    }
    setLoading(false);
  };

  const getPerformanceMessage = () => {
    if (streak === 0) return "Better luck next time!";
    if (streak < 3) return "Not bad for a start!";
    if (streak < 5) return "Getting the hang of it!";
    if (streak < 10) return "Impressive streak!";
    if (streak < 15) return "You're a Reddit data expert!";
    return "Absolutely incredible!";
  };

  const isNewRecord = streak === bestStreak && streak > 0;

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        {/* Icon */}
        <div className="mb-6">
          {isNewRecord ? (
            <Trophy className="w-20 h-20 text-yellow-500 mx-auto" />
          ) : (
            <Award className="w-20 h-20 text-orange-500 mx-auto" />
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Game Over!</h1>
        
        {isNewRecord && (
          <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3 mb-4">
            <p className="text-yellow-800 font-semibold">🎉 New Personal Record!</p>
          </div>
        )}

        {/* Performance Message */}
        <p className="text-gray-600 mb-6">{getPerformanceMessage()}</p>

        {/* Stats */}
        <div className="space-y-4 mb-8">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-3xl font-bold text-orange-600 mb-1">{streak}</div>
            <div className="text-gray-600">Final Streak</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-xl font-bold text-gray-900">{bestStreak}</div>
              <div className="text-sm text-gray-600">Best Streak</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-xl font-bold text-gray-900">
                {streak > 0 ? Math.round((streak / (streak + 1)) * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Play Again</span>
          </button>
          
          <button
            onClick={shareResult}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2"
          >
            <Share className="w-5 h-5" /> 
            <span>{loading ? "Sharing..." : "Share Score"}</span>  
          </button>
        </div>

        {/* Fun Fact */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
          <p className="text-sm text-blue-800">
            <strong>Did you know?</strong> The most active subreddit can have over 100,000 comments per day!
          </p>
        </div>
      </div>
    </div>
  );
};

export default GameOver;