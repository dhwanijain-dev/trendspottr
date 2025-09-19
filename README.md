# Reddit Subreddit High or Lower

A fun and responsive web game where you guess which of two subreddits has more members. Inspired by the classic "Higher or Lower" format, this app challenges your knowledge of Reddit's most popular communities!

## Features

- 🎮 **Simple Gameplay:** Guess if the next subreddit has more or fewer members than the previous one.
- 📱 **Mobile Responsive:** Fully responsive design for seamless play on mobile and desktop.
- 🏆 **Streak Tracking:** See your current streak and your best streak.
- 🔄 **Randomized Rounds:** Each round features different subreddit pairs with slight member count variance for replayability.
- ✨ **Clean UI:** Modern, easy-to-use interface built with React and Tailwind CSS.

## How to Play

1. Two subreddits are shown side by side.
2. Guess if the second subreddit has a higher or lower member count than the first.
3. Your streak increases for each correct guess. The game ends when you guess wrong.
4. Try to beat your best streak!

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/yourusername/reddit-high-or-lower.git
    cd reddit-high-or-lower
    ```

2. Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3. Start the development server:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/client/components/`
  - `Game.tsx` - Main game logic and layout
  - `SubredditCard.tsx` - Card UI for each subreddit
  - `GameOver.tsx` - Game over screen
- `src/client/services/redditService.ts` - Provides subreddit data and randomization logic

## Customization

- To add or edit subreddits, modify the `subreddits` array in `src/client/services/redditService.ts`.
- The game currently uses mock data for demonstration. You can integrate the Reddit API for live data.

## License

MIT

---

Made with ❤️ for Reddit fans!