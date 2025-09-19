import { navigateTo } from '@devvit/web/client';
import { useCounter } from './hooks/useCounter';
import Game from './components/Game';

export const App = () => {
  const {  username, loading } = useCounter();
  return (
    <div className="flex relative flex-col justify-center  items-center min-h-screen gap-4">
      
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-2xl font-bold text-center text-gray-900 ">
          {username ? `Hey ${username} 👋` : ''}  
        </h1>
        <Game />
      </div>
      

    </div>
  );
};
