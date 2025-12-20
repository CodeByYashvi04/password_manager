import React, { useState } from 'react';
import { Shield, Zap, Brain, Lock, MessageCircle, Siren as Firewall, Bug, Trophy, Home } from 'lucide-react';
import IntroPage from './components/IntroPage';
import MainMenu from './components/MainMenu';
import Level1EmailAnalyzer from './components/levels/Level1EmailAnalyzer';
import Level2PasswordRoast from './components/levels/Level2PasswordRoast';
import Level3PhishingChat from './components/levels/Level3PhishingChat';
import Level4FirewallPuzzle from './components/levels/Level4FirewallPuzzle';
import Level5MalwareAnalyzer from './components/levels/Level5MalwareAnalyzer';
import Level6PromptInjection from './components/levels/Level6PromptInjection';
import BonusRound from './components/levels/BonusRound';
import HackBot from './components/HackBot';

export interface GameState {
  currentLevel: string;
  completedLevels: string[];
  score: number;
  streak: number;
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: 'menu',
    completedLevels: [],
    score: 0,
    streak: 0
  });

  const [hackBotMessage, setHackBotMessage] = useState("Yo, welcome to Hack or Wack! I'm HackBot420, your sarcastic cybersecurity sensei. Ready to learn some digital self-defense? Let's see if you can hack it! 🧠");

  const levels = [
    { id: 'level1', name: 'Phish & Chips', icon: Brain, description: 'Email Analyzer' },
    { id: 'level2', name: 'Password Roast', icon: Lock, description: 'Strength Testing' },
    { id: 'level3', name: 'Chat Trap', icon: MessageCircle, description: 'Social Engineering' },
    { id: 'level4', name: 'Firewall Fortress', icon: Firewall, description: 'Network Defense' },
    { id: 'level5', name: 'Malware Hunter', icon: Bug, description: 'File Analysis' },
    { id: 'level6', name: 'Prompt Injection', icon: Zap, description: 'AI Hacking' },
    { id: 'bonus', name: 'Make Your Own Phish', icon: Trophy, description: 'Bonus Round' }
  ];

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const goToLevel = (levelId: string) => {
    setGameState(prev => ({ ...prev, currentLevel: levelId }));
  };

  const goHome = () => {
    setGameState(prev => ({ ...prev, currentLevel: 'menu' }));
  };

  const startGame = () => {
    setShowIntro(false);
    setHackBotMessage("Yo, welcome to Hack or Wack! I'm HackBot420, your sarcastic cybersecurity sensei. Ready to learn some digital self-defense? Let's see if you can hack it! 🧠");
  };

  // Show intro page first
  if (showIntro) {
    return <IntroPage onStartGame={startGame} />;
  }

  const renderCurrentLevel = () => {
    switch (gameState.currentLevel) {
      case 'menu':
        return <MainMenu 
          levels={levels} 
          gameState={gameState} 
          onLevelSelect={goToLevel}
          onHackBotMessage={setHackBotMessage}
        />;
      case 'level1':
        return <Level1EmailAnalyzer 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      case 'level2':
        return <Level2PasswordRoast 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      case 'level3':
        return <Level3PhishingChat 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      case 'level4':
        return <Level4FirewallPuzzle 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      case 'level5':
        return <Level5MalwareAnalyzer 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      case 'level6':
        return <Level6PromptInjection 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      case 'bonus':
        return <BonusRound 
          gameState={gameState} 
          updateGameState={updateGameState}
          onHackBotMessage={setHackBotMessage}
          onGoHome={goHome}
        />;
      default:
        return <MainMenu 
          levels={levels} 
          gameState={gameState} 
          onLevelSelect={goToLevel}
          onHackBotMessage={setHackBotMessage}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-green-500/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-green-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Hack or Wack!
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-gray-400">Score:</span>
              <span className="text-green-400 font-bold ml-1">{gameState.score}</span>
            </div>
            <div className="text-sm">
              <span className="text-gray-400">Streak:</span>
              <span className="text-blue-400 font-bold ml-1">{gameState.streak}</span>
            </div>
            {gameState.currentLevel !== 'menu' && (
              <button
                onClick={goHome}
                className="flex items-center space-x-1 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <Home className="w-4 h-4" />
                <span className="text-sm">Home</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4">
        {renderCurrentLevel()}
      </div>

      {/* HackBot */}
      <HackBot message={hackBotMessage} />
    </div>
  );
}

export default App;