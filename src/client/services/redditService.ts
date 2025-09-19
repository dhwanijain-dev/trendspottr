export interface SubredditData {
  name: string;
  description: string;
  members: number;
}

// Mock Reddit data - in a real implementation, this would fetch from Reddit API
// Expanded and more challenging subreddit data
const subreddits: SubredditData[] = [
  // Original List
  { name: 'gaming', description: 'Gaming community', members: 34500000 },
  { name: 'movies', description: 'Movie discussions', members: 28900000 },
  { name: 'AskReddit', description: 'Ask anything', members: 41200000 },
  { name: 'worldnews', description: 'World news', members: 31800000 },
  { name: 'funny', description: 'Funny content', members: 40500000 },
  { name: 'todayilearned', description: 'Today I learned', members: 29100000 },
  { name: 'science', description: 'Scientific discussions', members: 26800000 },
  { name: 'technology', description: 'Technology news', members: 11900000 },
  { name: 'sports', description: 'Sports discussions', members: 3800000 },
  { name: 'Music', description: 'Music community', members: 17600000 },
  { name: 'food', description: 'Food lovers', members: 5900000 },
  { name: 'books', description: 'Book discussions', members: 18400000 },
  { name: 'programming', description: 'Programming community', members: 4200000 },
  { name: 'fitness', description: 'Fitness community', members: 9800000 },
  { name: 'photography', description: 'Photography enthusiasts', members: 3900000 },
  { name: 'travel', description: 'Travel community', members: 4200000 },
  { name: 'cooking', description: 'Cooking enthusiasts', members: 4700000 },
  { name: 'DIY', description: 'Do it yourself', members: 18900000 },
  { name: 'art', description: 'Art community', members: 20100000 },
  { name: 'history', description: 'Historical discussions', members: 15600000 },

  // New, Harder Entries
  { name: 'dataisbeautiful', description: 'Visualizations of data', members: 17400000 },
  { name: 'explainlikeimfive', description: 'Simple explanations', members: 21300000 },
  { name: 'MechanicalKeyboards', description: 'Clicky clacky keyboards', members: 1300000 },
  { name: 'personalfinance', description: 'Managing your money', members: 16200000 },
  { name: 'oddlysatisfying', description: 'Things that just feel right', members: 25700000 },
  { name: 'Whatcouldgowrong', description: 'Videos of bad ideas', members: 6300000 },
  { name: 'blender', description: '3D modeling software', members: 1200000 },
  { name: 'woodworking', description: 'Building with wood', members: 4100000 },
  { name: 'mildlyinteresting', description: 'For the mildly interesting', members: 22500000 },
  { name: 'gardening', description: 'For green thumbs', members: 4800000 },
  { name: 'AmItheAsshole', description: 'Moral judgments on conflicts', members: 8100000 },
  { name: 'wallstreetbets', description: 'High-risk trading', members: 12900000 },
  { name: 'fountainpens', description: 'For pen aficionados', members: 285000 },
  { name: 'AskHistorians', description: 'In-depth history answers', members: 1900000 },
  { name: 'iamverysmart', description: 'People trying too hard', members: 6200000 },
  { name: 'HighQualityGifs', description: 'The best of GIFs', members: 9200000 },
  { name: 'whatsthisbug', description: 'Insect identification', members: 580000 },
  { name: 'DnD', description: 'Dungeons & Dragons', members: 2700000 },
  { name: 'UnresolvedMysteries', description: 'Discussing cold cases', members: 1800000 },
  { name: 'Gunpla', description: 'Gundam model kits', members: 270000 },
  { name: 'solotravel', description: 'Traveling by yourself', members: 1600000 },
  { name: '3Dprinting', description: 'Making things with printers', members: 1400000 },
  { name: 'ChoosingBeggars', description: 'Entitled people', members: 2900000 },
  { name: 'CozyPlaces', description: 'Comfortable and cozy spots', members: 1700000 },
  { name: 'WeWantPlates', description: 'Food served on weird things', members: 860000 },
  { name: 'MapPorn', description: 'Beautiful and interesting maps', members: 2200000 },
  { name: 'MaliciousCompliance', description: 'Following rules to the letter', members: 2300000 },
  { name: 'perfectlycutscreams', description: 'Videos that end abruptly', members: 1500000 },
  { name: 'DivorcedBirds', description: 'Imagined bird drama', members: 180000 },
  { name: 'BreadStapledToTrees', description: 'Exactly what it sounds like', members: 340000 },
];
const addVariance = (baseValue: number, variance: number = 0.15): number => {
  const min = baseValue * (1 - variance);
  const max = baseValue * (1 + variance);
  return Math.floor(Math.random() * (max - min) + min);
};

export const getRandomSubreddits = (): [SubredditData, SubredditData] => {
  if (subreddits.length < 2) {
    throw new Error("Need at least 2 subreddits to play the game");
  }

  const shuffled = [...subreddits].sort(() => 0.5 - Math.random());

  const first: SubredditData = {
    ...shuffled[0]!,
    members: addVariance(shuffled[0]!.members),
  };

  const second: SubredditData = {
    ...shuffled[1]!,
    members: addVariance(shuffled[1]!.members),
  };

  return [first, second];
};