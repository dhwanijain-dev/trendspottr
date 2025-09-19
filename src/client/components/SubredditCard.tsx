import React from 'react';
import { Users, CheckCircle, XCircle } from 'lucide-react';
import { SubredditData } from '../services/redditService';

interface SubredditCardProps {
  subreddit: SubredditData;
  revealed: boolean;
  isFirst: boolean;
  guess?: 'higher' | 'lower' | null;
  compareTo?: number;
}

const SubredditCard: React.FC<SubredditCardProps> = ({ 
  subreddit, 
  revealed, 
  isFirst, 
  guess, 
  compareTo 
}) => {
  const isCorrectGuess = () => {
    if (!guess || compareTo === undefined) return null;
    const isHigher = subreddit.members >= compareTo;
    return (guess === 'higher' && isHigher) || (guess === 'lower' && !isHigher);
  };

  const getResultIcon = () => {
    const correct = isCorrectGuess();
    if (correct === true) return <CheckCircle className="w-8 h-8 text-green-500" />;
    if (correct === false) return <XCircle className="w-8 h-8 text-red-500" />;
    return null;
  };

  return (
    <div className={`
      bg-white rounded-2xl shadow-lg border-2 transition-all duration-500 transform
      ${revealed && !isFirst ? 'border-orange-300 shadow-xl scale-105' : 'border-gray-200'}
      ${isFirst ? 'opacity-100' : revealed ? 'opacity-100' : 'opacity-75'}
    `}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">📱</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">r/{subreddit.name}</h3>
              <p className="text-sm text-gray-600">{subreddit.description}</p>
            </div>
          </div>
          {revealed && !isFirst && getResultIcon()}
        </div>

        {/* Members */}
        <div className="flex items-center justify-between mt-6 mb-2">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-gray-500" />
            <span className="text-gray-700 mr-3">Members</span>
          </div>
          <span className="font-semibold text-gray-900 text-2xl">
            {revealed || isFirst ? subreddit.members.toLocaleString() : '???'}
          </span>
        </div>

        {/* Difference display */}
        {revealed && !isFirst && compareTo !== undefined && (
          <div className="pt-4 border-t mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className={`font-semibold ${
                subreddit.members >= compareTo ? 'text-green-600' : 'text-red-600'
              }`}>
                {subreddit.members >= compareTo ? '+' : ''}
                {(((subreddit.members - compareTo) / compareTo) * 100).toFixed(1)}%
              </span>
              <span className="text-gray-600">vs previous</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubredditCard;