import React, { useState } from 'react';
import { Mail, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { GameState } from '../../App';

interface Level1Props {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  onHackBotMessage: (message: string) => void;
  onGoHome: () => void;
}

const emails = [
  {
    id: 1,
    from: "noreply@paypal.com",
    subject: "Your account will be suspended",
    body: "Dear valued customer,\n\nYour PayPal account will be suspended within 24 hours due to suspicious activity. Please click the link below to verify your account immediately.\n\nVerify Now: http://paypal-verify.sketchy-domain.ru\n\nThank you,\nPayPal Team",
    isPhishing: true,
    redFlags: ["Suspicious domain (.ru)", "Urgent tone", "Generic greeting", "Suspicious URL"]
  },
  {
    id: 2,
    from: "notifications@github.com",
    subject: "Security alert: New sign-in to your account",
    body: "Hi there,\n\nWe noticed a new sign-in to your GitHub account from a new device.\n\nDevice: Chrome on macOS\nLocation: San Francisco, CA\nTime: Dec 15, 2024, 2:30 PM PST\n\nIf this was you, you can ignore this email. If not, please secure your account immediately.\n\nGitHub Security Team",
    isPhishing: false,
    redFlags: []
  },
  {
    id: 3,
    from: "elon@tesla.com",
    subject: "🚀 FREE CRYPTO GIVEAWAY - 1000 BTC!!! 🚀",
    body: "CONGRATULATIONS!!!\n\nElon Musk is giving away 1000 Bitcoin to celebrate Tesla's success! Send 0.1 BTC to this address and get 10 BTC back instantly:\n\n1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa\n\nHURRY! Only 24 hours left!\n\n- Elon Musk (totally real)",
    isPhishing: true,
    redFlags: ["Too good to be true", "Crypto scam", "Urgency tactics", "Fake celebrity endorsement"]
  }
];

const Level1EmailAnalyzer: React.FC<Level1Props> = ({ 
  gameState, 
  updateGameState, 
  onHackBotMessage, 
  onGoHome 
}) => {
  const [currentEmailIndex, setCurrentEmailIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null);
  const [levelScore, setLevelScore] = useState(0);

  const currentEmail = emails[currentEmailIndex];

  const handleAnswer = (isPhishing: boolean) => {
    setUserAnswer(isPhishing);
    setShowResult(true);
    
    const isCorrect = isPhishing === currentEmail.isPhishing;
    let message = "";
    
    if (isCorrect) {
      setLevelScore(prev => prev + 100);
      if (currentEmail.isPhishing) {
        const roasts = [
          "Nice catch! That email was faker than a politician's promises. Those red flags were waving harder than a cheerleader at the Super Bowl! 💀",
          "Boom! You spotted that phish like a hawk! That sketchy domain was more obvious than a catfish profile pic. Stay sharp! 🎣",
          "Excellent work! That scam was more transparent than my browser history. You're learning, grasshopper! 🧠"
        ];
        message = roasts[Math.floor(Math.random() * roasts.length)];
      } else {
        const goodMessages = [
          "Correct! This one's legit - sometimes real companies do send boring security alerts. Not everything is a trap, but stay paranoid anyway! 🔐",
          "Right on! This email passes the vibe check. Real companies actually do send legitimate notifications sometimes. Wild, I know! ✅",
          "Good call! This one's actually from the real deal. See how they didn't ask for your firstborn or crypto wallet? That's a green flag! 🟢"
        ];
        message = goodMessages[Math.floor(Math.random() * goodMessages.length)];
      }
    } else {
      const wrongMessages = [
        "Oof, that's a big L! You got played harder than a mobile game ad. Let me break down why you're wrong... 💀",
        "Nah fam, you missed the mark on that one. Time for some digital education! 🧢",
        "Wrong answer bestie! Don't worry, even cybersecurity experts sometimes click on sus links after their third coffee. Learn from this! 📚"
      ];
      message = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
    }
    
    onHackBotMessage(message);
  };

  const nextEmail = () => {
    if (currentEmailIndex < emails.length - 1) {
      setCurrentEmailIndex(prev => prev + 1);
      setShowResult(false);
      setUserAnswer(null);
    } else {
      // Level complete
      const newCompletedLevels = [...gameState.completedLevels];
      if (!newCompletedLevels.includes('level1')) {
        newCompletedLevels.push('level1');
      }
      
      updateGameState({
        completedLevels: newCompletedLevels,
        score: gameState.score + levelScore,
        streak: gameState.streak + 1
      });
      
      onHackBotMessage("Level 1 complete! You're getting the hang of this phishing detection thing. Ready for the next challenge? Your password game is about to get roasted! 🔥");
      onGoHome();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          🧠 Level 1: Phish & Chips
        </h2>
        <p className="text-gray-300">
          Email {currentEmailIndex + 1} of {emails.length} • Score: {levelScore}
        </p>
      </div>

      {/* Level Instructions */}
      <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-white font-bold text-sm">?</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-blue-400 mb-2">📧 How to Play:</h3>
            <ul className="space-y-1 text-blue-300 text-sm">
              <li>• <strong>Read each email carefully</strong> - Look for suspicious elements</li>
              <li>• <strong>Check the sender</strong> - Is the domain legit or sketchy?</li>
              <li>• <strong>Analyze the content</strong> - Urgent tone? Too good to be true?</li>
              <li>• <strong>Make your choice</strong> - Click ✅ Legit or ❌ Phishing</li>
              <li>• <strong>Learn from feedback</strong> - HackBot420 will explain the red flags!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Email Display */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
        <div className="bg-gray-900/50 p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Mail className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold">Email Analysis</h3>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 font-medium">From:</span>
              <span className="text-white">{currentEmail.from}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 font-medium">Subject:</span>
              <span className="text-white">{currentEmail.subject}</span>
            </div>
          </div>
          
          <div className="bg-gray-900/50 p-4 rounded-lg">
            <pre className="text-gray-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
              {currentEmail.body}
            </pre>
          </div>
        </div>
      </div>

      {/* Answer Buttons */}
      {!showResult && (
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => handleAnswer(false)}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-lg transition-colors font-semibold"
          >
            <CheckCircle className="w-5 h-5" />
            <span>✅ Legit</span>
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-500 rounded-lg transition-colors font-semibold"
          >
            <XCircle className="w-5 h-5" />
            <span>❌ Phishing</span>
          </button>
        </div>
      )}

      {/* Result Display */}
      {showResult && (
        <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
          <div className="text-center mb-4">
            <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold ${
              userAnswer === currentEmail.isPhishing 
                ? 'bg-green-600/20 text-green-400' 
                : 'bg-red-600/20 text-red-400'
            }`}>
              {userAnswer === currentEmail.isPhishing ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5" />
                  <span>Wrong!</span>
                </>
              )}
            </div>
          </div>
          
          <div className="space-y-3">
            <p className="text-center text-gray-300">
              This email is <span className="font-bold text-white">
                {currentEmail.isPhishing ? "PHISHING" : "LEGITIMATE"}
              </span>
            </p>
            
            {currentEmail.redFlags.length > 0 && (
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-red-400 mb-2">🚩 Red Flags:</h4>
                <ul className="space-y-1">
                  {currentEmail.redFlags.map((flag, index) => (
                    <li key={index} className="text-red-300 text-sm">• {flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="text-center mt-6">
            <button
              onClick={nextEmail}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors font-semibold mx-auto"
            >
              <span>{currentEmailIndex < emails.length - 1 ? 'Next Email' : 'Complete Level'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Level1EmailAnalyzer;