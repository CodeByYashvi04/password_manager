import React, { useState } from 'react';
import { ArrowLeft, Shield, Eye, EyeOff, AlertTriangle, CheckCircle, XCircle, HelpCircle } from 'lucide-react';
import HackBot from '../HackBot';

interface Level2Props {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  onHackBotMessage: (message: string) => void;
  onGoHome: () => void;
}

const Level2PasswordRoast: React.FC<Level2Props> = ({ 
  gameState, 
  updateGameState, 
  onHackBotMessage, 
  onGoHome 
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [attempts, setAttempts] = useState(0);

  const commonPasswords = [
    'password', '123456', 'password123', 'admin', 'qwerty', 'letmein',
    'welcome', 'monkey', '1234567890', 'abc123', 'Password1', 'iloveyou'
  ];

  const analyzePassword = (pwd: string) => {
    let score = 0;
    let feedback = [];
    let roast = '';

    // Length check
    if (pwd.length >= 12) {
      score += 25;
      feedback.push('✅ Good length (12+ characters)');
    } else if (pwd.length >= 8) {
      score += 15;
      feedback.push('⚠️ Decent length, but 12+ is better');
    } else {
      feedback.push('❌ Too short! Aim for 12+ characters');
    }

    // Character variety
    const hasLower = /[a-z]/.test(pwd);
    const hasUpper = /[A-Z]/.test(pwd);
    const hasNumbers = /\d/.test(pwd);
    const hasSymbols = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd);

    let varietyScore = 0;
    if (hasLower) varietyScore += 10;
    if (hasUpper) varietyScore += 10;
    if (hasNumbers) varietyScore += 10;
    if (hasSymbols) varietyScore += 15;

    score += varietyScore;

    if (varietyScore >= 35) {
      feedback.push('✅ Great character variety!');
    } else {
      feedback.push('❌ Mix it up! Use uppercase, lowercase, numbers & symbols');
    }

    // Common password check
    if (commonPasswords.some(common => pwd.toLowerCase().includes(common.toLowerCase()))) {
      score -= 30;
      feedback.push('❌ Contains common password patterns');
    }

    // Personal info patterns
    const personalPatterns = ['123', 'abc', 'qwe', 'password', 'admin', 'user'];
    if (personalPatterns.some(pattern => pwd.toLowerCase().includes(pattern))) {
      score -= 15;
      feedback.push('❌ Avoid predictable patterns');
    }

    // Uniqueness bonus
    const uniqueChars = new Set(pwd).size;
    if (uniqueChars / pwd.length > 0.7) {
      score += 10;
      feedback.push('✅ Good character uniqueness');
    }

    // Generate roast based on score
    if (score >= 85) {
      roast = "Yo, this password is more secure than Fort Knox! Hackers gonna need therapy after trying to crack this beast. You've ascended to password godhood! 🔐👑";
    } else if (score >= 70) {
      roast = "Not bad, not bad! This password could probably survive a zombie apocalypse. Still got room for improvement though, champ! 💪";
    } else if (score >= 50) {
      roast = "Eh, it's kinda mid tbh. Like ordering vanilla ice cream when there's 31 flavors. Spice it up a bit! 🌶️";
    } else if (score >= 25) {
      roast = "Bruh... this password is weaker than my WiFi signal during a storm. My grandma's cat could probably guess this! 😹";
    } else {
      roast = "YIKES! This password is so trash, even a toddler with a Fisher-Price laptop could crack it. Delete this and start over, bestie! 💀";
    }

    return {
      score: Math.max(0, Math.min(100, score)),
      feedback,
      roast,
      strength: score >= 85 ? 'Legendary' : score >= 70 ? 'Strong' : score >= 50 ? 'Decent' : score >= 25 ? 'Weak' : 'Trash'
    };
  };

  const handleAnalyze = () => {
    if (!password.trim()) return;
    
    const result = analyzePassword(password);
    setAnalysis(result);
    setAttempts(prev => prev + 1);
    
    onHackBotMessage(result.roast);

    if (result.score >= 70 && attempts >= 1) {
      const newCompletedLevels = [...gameState.completedLevels];
      if (!newCompletedLevels.includes('level2')) {
        newCompletedLevels.push('level2');
      }
      
      updateGameState({
        completedLevels: newCompletedLevels,
        score: gameState.score + result.score,
        streak: gameState.streak + 1
      });
      
      setTimeout(() => {
        onHackBotMessage("Password level complete! Your digital security game is getting stronger. Ready for some social engineering challenges? 💬");
        onGoHome();
      }, 2000);
    }
  };

  const handleReset = () => {
    setPassword('');
    setAnalysis(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-400';
    if (score >= 70) return 'text-blue-400';
    if (score >= 50) return 'text-yellow-400';
    if (score >= 25) return 'text-orange-400';
    return 'text-red-400';
  };

  const getStrengthIcon = (strength: string) => {
    switch (strength) {
      case 'Legendary': return <Shield className="w-6 h-6 text-green-400" />;
      case 'Strong': return <CheckCircle className="w-6 h-6 text-blue-400" />;
      case 'Decent': return <AlertTriangle className="w-6 h-6 text-yellow-400" />;
      case 'Weak': return <XCircle className="w-6 h-6 text-orange-400" />;
      default: return <XCircle className="w-6 h-6 text-red-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onGoHome}
          className="mb-6 flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Home
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🔥 Password Strength Roast
          </h1>
          <p className="text-red-300 text-lg">
            Level 2: Let HackBot420 roast your password choices
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-red-300 font-semibold mb-2">How to Play:</h3>
              <ul className="text-red-200 text-sm space-y-1">
                <li>• Enter a password you want to test (don't use your real passwords!)</li>
                <li>• HackBot420 will analyze and roast your password choice</li>
                <li>• Learn what makes passwords strong or weak</li>
                <li>• Try different passwords to see how the score changes</li>
                <li>• Aim for a "Strong" or "Legendary" rating to master this level!</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Password Input */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-red-500/20">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-red-400" />
              Test Your Password
            </h2>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a password to test..."
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-400 focus:outline-none pr-12"
                  onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAnalyze}
                  disabled={!password.trim()}
                  className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  Roast My Password! 🔥
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                  Reset
                </button>
              </div>

              {attempts > 0 && (
                <div className="text-center text-gray-400 text-sm">
                  Attempts: {attempts} | {attempts >= 3 && analysis?.score >= 70 ? 'Level Complete! 🎉' : 'Keep trying!'}
                </div>
              )}
            </div>
          </div>

          {/* Analysis Results */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-red-500/20">
            <h2 className="text-xl font-bold text-white mb-4">Analysis Results</h2>
            
            {analysis ? (
              <div className="space-y-4">
                {/* Score Display */}
                <div className="text-center p-4 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {getStrengthIcon(analysis.strength)}
                    <span className="text-2xl font-bold text-white">{analysis.strength}</span>
                  </div>
                  <div className={`text-3xl font-bold ${getScoreColor(analysis.score)}`}>
                    {analysis.score}/100
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      analysis.score >= 85 ? 'bg-green-400' :
                      analysis.score >= 70 ? 'bg-blue-400' :
                      analysis.score >= 50 ? 'bg-yellow-400' :
                      analysis.score >= 25 ? 'bg-orange-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${analysis.score}%` }}
                  ></div>
                </div>

                {/* Feedback */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-white">Detailed Feedback:</h3>
                  {analysis.feedback.map((item: string, index: number) => (
                    <div key={index} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-8">
                <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Enter a password to see the analysis!</p>
              </div>
            )}
          </div>
        </div>

        {/* HackBot Response */}
        {analysis && (
          <div className="mt-8">
            <HackBot message={analysis.roast} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Level2PasswordRoast;