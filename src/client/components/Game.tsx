import React, { useState, useEffect } from 'react';
import { TrendingUp, Award } from 'lucide-react';
import SubredditCard from './SubredditCard';
import GameOver from './GameOver';
import { getRandomSubreddits, SubredditData } from '../services/redditService';
 
type GameState = 'playing' | 'revealing' | 'gameOver';

const Game: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [streak, setStreak] = useState(0);
  const [currentPair, setCurrentPair] = useState<[SubredditData, SubredditData] | null>(null);
  const [guess, setGuess] = useState<'higher' | 'lower' | null>(null);
  const [bestStreak, setBestStreak] = useState(0);

  useEffect(() => {
    loadNewPair();
    const saved = localStorage.getItem('trendspottr-best');
    if (saved) setBestStreak(parseInt(saved));
  }, []);

  const loadNewPair = async () => {
    const pair = await getRandomSubreddits();   
    setCurrentPair(pair);
    setGuess(null);
    setGameState('playing');
  };

  const makeGuess = (guessType: 'higher' | 'lower') => {
    if (!currentPair || gameState !== 'playing') return;
    
    setGuess(guessType);
    setGameState('revealing');

    setTimeout(() => {
      const [first, second] = currentPair;
      const isCorrect = 
        (guessType === 'higher' && second.members >= first.members) ||
        (guessType === 'lower' && second.members < first.members);

      if (isCorrect) {
        const newStreak = streak + 1;
        setStreak(newStreak);
        if (newStreak > bestStreak) {
          setBestStreak(newStreak);
          localStorage.setItem('trendspottr-best', newStreak.toString());
        }
        setTimeout(() => loadNewPair(), 2000);
      } else {
        setTimeout(() => setGameState('gameOver'), 2000);
      }
    }, 1500);
  };

  const resetGame = () => {
    setStreak(0);
    loadNewPair();
  };

  if (gameState === 'gameOver') {
    return <GameOver streak={streak} bestStreak={bestStreak} onRestart={resetGame} />;
  }

  if (!currentPair) return null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="shadow-sm border-b w-full">
        <div className="max-w-4xl mx-auto px-2 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
            <div className="flex items-center space-x-2 mb-2 sm:mb-0">
              <TrendingUp className="w-8 h-8 text-orange-500" />
              <h1 className="text-xl sm:text-2xl font-bold text-black">Trendspottr</h1>
            </div>
            <div className="flex items-center space-x-4 sm:space-x-6">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="text-xs sm:text-sm text-gray-600">Best: {bestStreak}</span>
              </div>
              <div className="bg-orange-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-semibold text-sm sm:text-base">
                Streak: {streak}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Game Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-2 sm:px-6 py-4 sm:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-black mb-1 sm:mb-2">
            Which subreddit has more members?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Make your guess and build your streak!
          </p>
        </div>

        {/* VS Layout: Subreddit vs Subreddit */}
        <div className="flex flex-col items-center gap-4 sm:gap-8 max-w-2xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row items-center w-full gap-4 sm:gap-8">
            {/* First Subreddit */}
            <div className="flex-1 w-full max-w-xs sm:max-w-md mx-auto">
              <SubredditCard 
                subreddit={currentPair[0]} 
                revealed={true}
                isFirst={true}
              />
            </div>

            {/* VS Divider */}
            <div className="flex flex-col items-center justify-center mx-0 sm:mx-2 my-4 sm:my-0">
              <div className="bg-white border-4 border-gray-200 rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-lg">
                <span className="text-xl sm:text-2xl font-bold text-gray-600">VS</span>
              </div>
              {gameState === 'playing' && (
                <div className="flex flex-row sm:flex-col space-x-2 sm:space-x-0 sm:space-y-3 mt-3 sm:mt-6">
                  <button
                    onClick={() => makeGuess('higher')}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
                  >
                    Higher ↑
                  </button>
                  <button
                    onClick={() => makeGuess('lower')}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
                  >
                    Lower ↓
                  </button>
                </div>
              )}
            </div>

            {/* Second Subreddit */}
            <div className="flex-1 w-full max-w-xs sm:max-w-md mx-auto">
              <SubredditCard 
                subreddit={currentPair[1]} 
                revealed={gameState === 'revealing'}
                isFirst={false}
                guess={guess}
                compareTo={currentPair[0].members}
              />
            </div>
          </div>
        </div>

        {gameState === 'revealing' && (
          <div className="text-center mt-6 sm:mt-8">
            <div className="animate-pulse text-base sm:text-lg text-gray-600">
              Revealing results...
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t w-full mt-auto">
        <div className="max-w-4xl mx-auto px-2 sm:px-6 py-3 sm:py-4 text-center text-gray-500 text-xs sm:text-base">
          <p>Discover the surprising activity levels of Reddit communities</p>
        </div>
      </footer>
    </div>
  );
};


export default Game;