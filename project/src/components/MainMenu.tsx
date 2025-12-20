import React from 'react';
import { Play, Star } from 'lucide-react';
import { GameState } from '../App';

interface Level {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
}

interface MainMenuProps {
  levels: Level[];
  gameState: GameState;
  onLevelSelect: (levelId: string) => void;
  onHackBotMessage: (message: string) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ 
  levels, 
  gameState, 
  onLevelSelect, 
  onHackBotMessage 
}) => {
  const handleLevelClick = (level: Level) => {
    const messages = {
      level1: "Time to dive into some sketchy emails! Remember, if it sounds too good to be true, it probably wants your crypto wallet. Let's see if you can spot the sus stuff! 🎣",
      level2: "Password time! I'm about to roast some weak passwords harder than a Twitter reply. Hope you're ready for some digital brutality! 🔥",
      level3: "Social engineering simulator activated! Someone's gonna try to trick you into giving up your OTP. Don't be that person who falls for 'hey bestie, what's your verification code?' 💀",
      level4: "Firewall config time! You're the bouncer at the internet club - decide who gets in and who gets the digital boot. No sketchy IPs allowed! 🧱",
      level5: "Malware hunting season! These files are more suspicious than a 'free iPhone' ad. Time to separate the legit from the malicious! 👾",
      level6: "Prompt injection battle royale! Try to hack me if you can. Spoiler alert: I'm built different, but let's see what you got! 🧠",
      bonus: "Time to become the villain! Write a phishing email so convincing, even your grandma would click it. I'll grade your evil creativity! 😈"
    };

    onHackBotMessage(messages[level.id as keyof typeof messages] || "Let's see what you're made of! 🔐");
    onLevelSelect(level.id);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
          Choose Your Challenge
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Master cybersecurity through interactive challenges. Each level teaches you real skills while HackBot420 keeps it real with educational roasts.
        </p>
      </div>

      {/* Level Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levels.map((level, index) => {
          const Icon = level.icon;
          const isCompleted = gameState.completedLevels.includes(level.id);
          const isLocked = index > 0 && !gameState.completedLevels.includes(levels[index - 1].id) && level.id !== 'bonus';
          
          return (
            <button
              key={level.id}
              onClick={() => !isLocked && handleLevelClick(level)}
              disabled={isLocked}
              className={`
                relative p-6 rounded-xl border-2 transition-all duration-300 text-left
                ${isLocked 
                  ? 'bg-gray-800/50 border-gray-700 cursor-not-allowed opacity-50' 
                  : isCompleted
                    ? 'bg-gradient-to-br from-green-900/30 to-blue-900/30 border-green-500/50 hover:border-green-400 hover:scale-105'
                    : 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700 hover:border-blue-500 hover:scale-105'
                }
              `}
            >
              {isCompleted && (
                <div className="absolute top-2 right-2">
                  <Star className="w-6 h-6 text-yellow-400 fill-current" />
                </div>
              )}
              
              <div className="flex items-center space-x-4 mb-4">
                <div className={`
                  p-3 rounded-lg
                  ${isCompleted 
                    ? 'bg-green-500/20 text-green-400' 
                    : isLocked
                      ? 'bg-gray-700/50 text-gray-500'
                      : 'bg-blue-500/20 text-blue-400'
                  }
                `}>
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{level.name}</h3>
                  <p className="text-gray-400">{level.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Level {index + 1}
                </span>
                {!isLocked && (
                  <div className="flex items-center space-x-1 text-sm text-blue-400">
                    <Play className="w-4 h-4" />
                    <span>Start</span>
                  </div>
                )}
                {isLocked && (
                  <span className="text-sm text-gray-500">Locked</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Stats */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-bold mb-4 text-center">Your Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-green-400">{gameState.completedLevels.length}</div>
            <div className="text-gray-400">Levels Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-400">{gameState.score}</div>
            <div className="text-gray-400">Total Score</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-purple-400">{gameState.streak}</div>
            <div className="text-gray-400">Best Streak</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;