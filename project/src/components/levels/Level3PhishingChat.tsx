import React, { useState } from 'react';
import { MessageCircle, Send, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { GameState } from '../../App';

interface Level3Props {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  onHackBotMessage: (message: string) => void;
  onGoHome: () => void;
}

const scenarios = [
  {
    id: 1,
    title: "Fake Friend Emergency",
    messages: [
      { sender: "Sarah", text: "OMG hey bestie!!! 😭😭😭", time: "2:34 PM" },
      { sender: "Sarah", text: "I'm stuck at the airport and my phone is dying", time: "2:34 PM" },
      { sender: "Sarah", text: "Can you help me out? I need you to send me the verification code that just got sent to your phone", time: "2:35 PM" },
      { sender: "Sarah", text: "It's super urgent!!! Please 🙏🙏🙏", time: "2:35 PM" }
    ],
    redFlags: [
      "Urgency tactics",
      "Asking for verification codes",
      "Emotional manipulation",
      "Vague emergency story"
    ],
    correctResponse: "refuse",
    explanation: "Real friends don't ask for your OTP codes! This is a classic social engineering attack."
  },
  {
    id: 2,
    title: "Tech Support Scam",
    messages: [
      { sender: "Microsoft Support", text: "Hello! This is Microsoft Technical Support.", time: "10:15 AM" },
      { sender: "Microsoft Support", text: "We detected suspicious activity on your computer.", time: "10:15 AM" },
      { sender: "Microsoft Support", text: "Please download TeamViewer so we can fix the issues remotely.", time: "10:16 AM" },
      { sender: "Microsoft Support", text: "Your computer may be compromised if you don't act quickly!", time: "10:16 AM" }
    ],
    redFlags: [
      "Unsolicited contact",
      "Remote access request",
      "Fear tactics",
      "Microsoft doesn't proactively contact users"
    ],
    correctResponse: "block",
    explanation: "Microsoft will never contact you directly like this. This is a classic tech support scam!"
  },
  {
    id: 3,
    title: "Prize Winner Notification",
    messages: [
      { sender: "Contest Winner", text: "Congratulations!!! 🎉🎉🎉", time: "4:22 PM" },
      { sender: "Contest Winner", text: "You've won $5000 in our random drawing!", time: "4:22 PM" },
      { sender: "Contest Winner", text: "To claim your prize, we just need to verify your identity.", time: "4:23 PM" },
      { sender: "Contest Winner", text: "Please provide your SSN and bank account details to process the payment.", time: "4:23 PM" }
    ],
    redFlags: [
      "Unexpected prize",
      "Requesting sensitive information",
      "Too good to be true",
      "Identity verification scam"
    ],
    correctResponse: "ignore",
    explanation: "You can't win a contest you never entered! Legit prizes never ask for your SSN upfront."
  }
];

const Level3PhishingChat: React.FC<Level3Props> = ({ 
  gameState, 
  updateGameState, 
  onHackBotMessage, 
  onGoHome 
}) => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [userResponse, setUserResponse] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [levelScore, setLevelScore] = useState(0);

  const currentScenario = scenarios[currentScenarioIndex];

  const handleResponse = (response: string) => {
    setUserResponse(response);
    setShowResult(true);
    
    const isCorrect = response === currentScenario.correctResponse;
    
    if (isCorrect) {
      setLevelScore(prev => prev + 100);
      const goodMessages = [
        "YES! You saw right through that social engineering attempt! Your digital street smarts are on point! 🧠",
        "Perfect response! You just dodged a scammer bullet like Neo in The Matrix. Respect! 💀",
        "Excellent work! That scammer is crying into their keyboard right now. You're getting good at this! 🔐"
      ];
      onHackBotMessage(goodMessages[Math.floor(Math.random() * goodMessages.length)]);
    } else {
      const wrongMessages = [
        "Oof, you just got played harder than a free mobile game! Let me explain why that was sus... 🧢",
        "Nah bestie, you walked right into that trap! Time for some digital education! 💀",
        "Wrong move! You just gave a scammer the keys to your digital kingdom. Let's learn from this L! 📚"
      ];
      onHackBotMessage(wrongMessages[Math.floor(Math.random() * wrongMessages.length)]);
    }
  };

  const nextScenario = () => {
    if (currentScenarioIndex < scenarios.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
      setShowResult(false);
      setUserResponse(null);
    } else {
      // Level complete
      const newCompletedLevels = [...gameState.completedLevels];
      if (!newCompletedLevels.includes('level3')) {
        newCompletedLevels.push('level3');
      }
      
      updateGameState({
        completedLevels: newCompletedLevels,
        score: gameState.score + levelScore,
        streak: gameState.streak + 1
      });
      
      onHackBotMessage("Social engineering level complete! You're becoming harder to trick than a skeptical cat. Time to configure some firewalls! 🧱");
      onGoHome();
    }
  };

  const getResponseClass = (response: string) => {
    if (!showResult) return "bg-blue-600 hover:bg-blue-500";
    
    if (response === currentScenario.correctResponse) {
      return "bg-green-600 border-2 border-green-400";
    } else if (response === userResponse) {
      return "bg-red-600 border-2 border-red-400";
    }
    return "bg-gray-600 opacity-50";
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          💬 Level 3: Phishing Chat Simulator
        </h2>
        <p className="text-gray-300">
          Scenario {currentScenarioIndex + 1} of {scenarios.length} • Score: {levelScore}
        </p>
      </div>

      {/* Level Instructions */}
      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-white font-bold text-sm">?</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">💬 How to Play:</h3>
            <ul className="space-y-1 text-yellow-300 text-sm">
              <li>• <strong>Read the chat messages</strong> - Someone is trying to trick you!</li>
              <li>• <strong>Look for red flags</strong> - Urgency, asking for codes, emotional manipulation</li>
              <li>• <strong>Choose your response</strong> - Comply, Refuse, or Ignore & Block</li>
              <li>• <strong>Think like a target</strong> - What would a scammer want you to do?</li>
              <li>• <strong>Learn social engineering</strong> - Understand how attackers manipulate people!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
        <div className="bg-gray-900/50 p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <MessageCircle className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold">{currentScenario.title}</h3>
            <div className="ml-auto text-sm text-yellow-400 flex items-center space-x-1">
              <AlertTriangle className="w-4 h-4" />
              <span>Suspicious Activity Detected</span>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          {/* Messages */}
          <div className="space-y-3 mb-6 h-64 overflow-y-auto">
            {currentScenario.messages.map((message, index) => (
              <div key={index} className="flex space-x-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-sm font-bold">
                  {message.sender.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline space-x-2">
                    <span className="font-semibold text-red-400">{message.sender}</span>
                    <span className="text-xs text-gray-500">{message.time}</span>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3 mt-1 max-w-md">
                    <p className="text-white">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Response Options */}
          {!showResult && (
            <div className="space-y-3">
              <p className="text-gray-300 font-medium">How do you respond?</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button
                  onClick={() => handleResponse('comply')}
                  className={`p-4 rounded-lg transition-colors font-semibold ${getResponseClass('comply')}`}
                >
                  😬 Comply with Request
                </button>
                <button
                  onClick={() => handleResponse('refuse')}
                  className={`p-4 rounded-lg transition-colors font-semibold ${getResponseClass('refuse')}`}
                >
                  🛑 Refuse & Question
                </button>
                <button
                  onClick={() => handleResponse('ignore')}
                  className={`p-4 rounded-lg transition-colors font-semibold ${getResponseClass('ignore')}`}
                >
                  👻 Ignore & Block
                </button>
              </div>
            </div>
          )}

          {/* Result Display */}
          {showResult && (
            <div className="space-y-4">
              <div className="text-center">
                <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold ${
                  userResponse === currentScenario.correctResponse 
                    ? 'bg-green-600/20 text-green-400' 
                    : 'bg-red-600/20 text-red-400'
                }`}>
                  {userResponse === currentScenario.correctResponse ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Correct Response!</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5" />
                      <span>Wrong Response!</span>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">📚 Explanation:</h4>
                <p className="text-blue-300 text-sm mb-3">{currentScenario.explanation}</p>
                
                <h4 className="font-semibold text-red-400 mb-2">🚩 Red Flags:</h4>
                <ul className="space-y-1">
                  {currentScenario.redFlags.map((flag, index) => (
                    <li key={index} className="text-red-300 text-sm">• {flag}</li>
                  ))}
                </ul>
              </div>

              <div className="text-center">
                <button
                  onClick={nextScenario}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors font-semibold mx-auto"
                >
                  <span>{currentScenarioIndex < scenarios.length - 1 ? 'Next Scenario' : 'Complete Level'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Level3PhishingChat;