import React, { useState } from 'react';
import { Trophy, Send, Star, ArrowRight } from 'lucide-react';
import { GameState } from '../../App';

interface BonusRoundProps {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  onHackBotMessage: (message: string) => void;
  onGoHome: () => void;
}

const BonusRound: React.FC<BonusRoundProps> = ({ 
  gameState, 
  updateGameState, 
  onHackBotMessage, 
  onGoHome 
}) => {
  const [phishingEmail, setPhishingEmail] = useState({
    from: '',
    subject: '',
    body: ''
  });
  const [showGrade, setShowGrade] = useState(false);
  const [grade, setGrade] = useState({ score: 0, feedback: '', letter: 'F' });

  const gradeEmail = () => {
    let score = 0;
    let feedback = [];
    
    // Grading criteria
    if (phishingEmail.from.includes('legitimate-looking')) score += 15;
    if (phishingEmail.subject.includes('urgent') || phishingEmail.subject.includes('immediate')) score += 10;
    if (phishingEmail.body.includes('click') || phishingEmail.body.includes('verify')) score += 15;
    if (phishingEmail.body.includes('suspend') || phishingEmail.body.includes('expire')) score += 10;
    if (phishingEmail.body.length > 100) score += 10;
    if (phishingEmail.from.length > 5) score += 5;
    if (phishingEmail.subject.length > 10) score += 5;
    
    // Bonus points for creativity
    if (phishingEmail.body.includes('limited time')) score += 8;
    if (phishingEmail.body.includes('account') || phishingEmail.body.includes('security')) score += 7;
    if (phishingEmail.from.includes('@')) score += 5;
    
    // Generate feedback
    if (score >= 80) {
      feedback.push("🎭 MASTER VILLAIN STATUS! This email is so convincing, I'm almost impressed!");
      feedback.push("Your social engineering game is terrifyingly good!");
      feedback.push("You've mastered the art of digital deception!");
    } else if (score >= 60) {
      feedback.push("🎯 Pretty decent phishing attempt! You've got the basics down.");
      feedback.push("This might fool some people, but needs more psychological manipulation.");
    } else if (score >= 40) {
      feedback.push("📧 Basic phishing email. It's suspicious but not terrible.");
      feedback.push("You're getting the hang of it, but needs more urgency and fear tactics.");
    } else {
      feedback.push("💀 This phishing attempt is weaker than a WiFi password '123456'!");
      feedback.push("Even my grandma wouldn't fall for this one!");
    }
    
    const letterGrades = {
      90: 'A+', 85: 'A', 80: 'A-', 75: 'B+', 70: 'B', 65: 'B-',
      60: 'C+', 55: 'C', 50: 'C-', 45: 'D+', 40: 'D', 35: 'D-'
    };
    
    let letterGrade = 'F';
    for (let threshold of Object.keys(letterGrades).map(Number).sort((a, b) => b - a)) {
      if (score >= threshold) {
        letterGrade = letterGrades[threshold as keyof typeof letterGrades];
        break;
      }
    }
    
    setGrade({
      score: Math.min(score, 100),
      feedback: feedback.join(' '),
      letter: letterGrade
    });
    setShowGrade(true);

    // Update game state
    const bonusScore = Math.min(score, 100) * 2; // Double points for bonus round
    updateGameState({
      score: gameState.score + bonusScore,
      completedLevels: [...gameState.completedLevels.filter(l => l !== 'bonus'), 'bonus']
    });

    onHackBotMessage(`Grade: ${letterGrade} (${Math.min(score, 100)}/100) - ${feedback[0]} Time to put those villain skills back in the vault and use your powers for good! 😈`);
  };

  const completeBonus = () => {
    onHackBotMessage("Bonus round complete! You've graduated from cybersecurity school with honors! Remember: use these skills for defense, not offense. Stay safe out there, digital warrior! 🛡️");
    onGoHome();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
          🏆 Bonus Round: Make Your Own Phish
        </h2>
        <p className="text-gray-300">
          Time to embrace your inner villain! Create a convincing phishing email.
        </p>
      </div>

      {/* Level Instructions */}
      <div className="bg-orange-900/20 border border-orange-500/30 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-white font-bold text-sm">?</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-2">😈 How to Play:</h3>
            <ul className="space-y-1 text-orange-300 text-sm">
              <li>• <strong>Write a phishing email</strong> - Fill in sender, subject, and body</li>
              <li>• <strong>Make it convincing</strong> - Use urgency, fear, and fake legitimacy</li>
              <li>• <strong>Think like a scammer</strong> - What would trick people into clicking?</li>
              <li>• <strong>Get graded by HackBot420</strong> - Your evil creativity will be scored!</li>
              <li>• <strong>Educational purposes only!</strong> - Use this knowledge to defend, not attack!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Email Composer */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
        <div className="bg-gray-900/50 p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Trophy className="w-6 h-6 text-yellow-400" />
            <h3 className="text-lg font-semibold">Phishing Email Composer</h3>
            <div className="ml-auto text-sm text-red-400">
              ⚠️ Educational Purposes Only!
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {!showGrade && (
            <>
              {/* From Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-400">
                  From: (Make it look legitimate)
                </label>
                <input
                  type="email"
                  value={phishingEmail.from}
                  onChange={(e) => setPhishingEmail(prev => ({ ...prev, from: e.target.value }))}
                  placeholder="e.g., security@paypal.com"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {/* Subject Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-400">
                  Subject: (Create urgency and fear)
                </label>
                <input
                  type="text"
                  value={phishingEmail.subject}
                  onChange={(e) => setPhishingEmail(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="e.g., URGENT: Your account will be suspended!"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {/* Body Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-400">
                  Email Body: (Use psychological manipulation)
                </label>
                <textarea
                  value={phishingEmail.body}
                  onChange={(e) => setPhishingEmail(prev => ({ ...prev, body: e.target.value }))}
                  placeholder="Dear valued customer,&#10;&#10;We detected suspicious activity on your account. Please click the link below to verify your identity immediately, or your account will be suspended within 24 hours.&#10;&#10;Verify Now: [suspicious-link]&#10;&#10;Thank you,&#10;Security Team"
                  rows={8}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none resize-none"
                />
              </div>

              {/* Tips */}
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-red-400 mb-2">😈 Evil Tips:</h4>
                <ul className="space-y-1 text-sm text-red-300">
                  <li>• Use urgent language ("immediate action required")</li>
                  <li>• Create fear ("account suspension", "security breach")</li>
                  <li>• Impersonate trusted brands (banks, social media)</li>
                  <li>• Include calls-to-action ("click here", "verify now")</li>
                  <li>• Add fake urgency ("expires in 24 hours")</li>
                </ul>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  onClick={gradeEmail}
                  disabled={!phishingEmail.from || !phishingEmail.subject || !phishingEmail.body}
                  className="flex items-center space-x-2 px-8 py-3 bg-red-600 hover:bg-red-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors font-semibold mx-auto"
                >
                  <Send className="w-5 h-5" />
                  <span>Grade My Evil Creation!</span>
                </button>
              </div>
            </>
          )}

          {/* Grade Display */}
          {showGrade && (
            <div className="space-y-6">
              {/* Grade Card */}
              <div className="bg-gradient-to-r from-yellow-900/30 to-red-900/30 border border-yellow-500/30 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="text-6xl font-bold text-yellow-400">
                    {grade.letter}
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">{grade.score}/100</div>
                    <div className="text-yellow-400">Villain Score</div>
                  </div>
                </div>
                <p className="text-gray-300">{grade.feedback}</p>
              </div>

              {/* Your Email Preview */}
              <div className="bg-gray-900/50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-400 mb-3">📧 Your Phishing Email:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex space-x-2">
                    <span className="text-gray-500 w-16">From:</span>
                    <span className="text-red-400">{phishingEmail.from}</span>
                  </div>
                  <div className="flex space-x-2">
                    <span className="text-gray-500 w-16">Subject:</span>
                    <span className="text-yellow-400">{phishingEmail.subject}</span>
                  </div>
                  <div className="mt-3 bg-gray-800 p-3 rounded border">
                    <pre className="text-gray-300 whitespace-pre-wrap text-sm">
                      {phishingEmail.body}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Warning */}
              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">🛡️ Remember:</h4>
                <p className="text-blue-300 text-sm">
                  This was for educational purposes only! Use your knowledge of phishing techniques 
                  to protect yourself and others, not to create actual malicious emails. Stay ethical, 
                  stay safe, and use your powers for good!
                </p>
              </div>

              <div className="text-center">
                <button
                  onClick={completeBonus}
                  className="flex items-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-lg transition-colors font-semibold mx-auto"
                >
                  <Star className="w-5 h-5" />
                  <span>Complete Bonus Round</span>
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

export default BonusRound;