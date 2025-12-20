import React, { useState } from 'react';
import { Shield, Ban, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { GameState } from '../../App';

interface Level4Props {
  gameState: GameState;
  updateGameState: (updates: Partial<GameState>) => void;
  onHackBotMessage: (message: string) => void;
  onGoHome: () => void;
}

const trafficData = [
  {
    id: 1,
    sourceIP: "192.168.1.100",
    port: 443,
    protocol: "HTTPS",
    payload: "Normal web traffic",
    shouldAllow: true,
    reasoning: "Internal network HTTPS traffic is typically safe"
  },
  {
    id: 2,
    sourceIP: "203.0.113.666",
    port: 3389,
    protocol: "RDP",
    payload: "Remote desktop connection attempt",
    shouldAllow: false,
    reasoning: "External RDP attempts are often malicious - block this!"
  },
  {
    id: 3,
    sourceIP: "10.0.0.50",
    port: 80,
    protocol: "HTTP",
    payload: "Software update request",
    shouldAllow: true,
    reasoning: "Internal network HTTP for updates is normal"
  },
  {
    id: 4,
    sourceIP: "185.220.101.42",
    port: 25,
    protocol: "SMTP",
    payload: "Bulk email sending",
    shouldAllow: false,
    reasoning: "Suspicious IP with bulk email - likely spam/malware"
  },
  {
    id: 5,
    sourceIP: "172.16.0.25",
    port: 22,
    protocol: "SSH",
    payload: "Admin login attempt",
    shouldAllow: true,
    reasoning: "Internal SSH for admin access is legitimate"
  }
];

const Level4FirewallPuzzle: React.FC<Level4Props> = ({ 
  gameState, 
  updateGameState, 
  onHackBotMessage, 
  onGoHome 
}) => {
  const [currentTrafficIndex, setCurrentTrafficIndex] = useState(0);
  const [userDecision, setUserDecision] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [levelScore, setLevelScore] = useState(0);

  const currentTraffic = trafficData[currentTrafficIndex];

  const handleDecision = (allow: boolean) => {
    setUserDecision(allow);
    setShowResult(true);
    
    const isCorrect = allow === currentTraffic.shouldAllow;
    
    if (isCorrect) {
      setLevelScore(prev => prev + 100);
      if (allow) {
        const allowMessages = [
          "Good call! This traffic is legit. You're like a digital bouncer who actually knows the VIP list! 🔐",
          "Correct! Sometimes you gotta let the good guys through. Nice firewall management skills! ✅",
          "Right on! That's legitimate traffic. You're getting good at separating the wheat from the malware! 🧠"
        ];
        onHackBotMessage(allowMessages[Math.floor(Math.random() * allowMessages.length)]);
      } else {
        const blockMessages = [
          "BLOCKED! You just shut down some sketchy traffic faster than a TikTok trend dies. Well done! 🧱",
          "Perfect block! That traffic was more suspicious than a 'hot singles in your area' ad. Great work! 💀",
          "Excellent! You blocked that threat like a pro goalkeeper. Your network is safe! 🛡️"
        ];
        onHackBotMessage(blockMessages[Math.floor(Math.random() * blockMessages.length)]);
      }
    } else {
      const wrongMessages = [
        "Oof, that's not the move! You either blocked legitimate traffic or let threats through. Let me explain why... 🧢",
        "Wrong choice bestie! Your firewall game needs some work. Time for a digital security lesson! 💀",
        "Nah, that ain't it! You just made your network admin cry. Let's learn from this mistake! 📚"
      ];
      onHackBotMessage(wrongMessages[Math.floor(Math.random() * wrongMessages.length)]);
    }
  };

  const nextTraffic = () => {
    if (currentTrafficIndex < trafficData.length - 1) {
      setCurrentTrafficIndex(prev => prev + 1);
      setShowResult(false);
      setUserDecision(null);
    } else {
      // Level complete
      const newCompletedLevels = [...gameState.completedLevels];
      if (!newCompletedLevels.includes('level4')) {
        newCompletedLevels.push('level4');
      }
      
      updateGameState({
        completedLevels: newCompletedLevels,
        score: gameState.score + levelScore,
        streak: gameState.streak + 1
      });
      
      onHackBotMessage("Firewall level complete! You're now certified in digital bouncing. Time to hunt some malware! 👾");
      onGoHome();
    }
  };

  const getIPColor = (ip: string) => {
    if (ip.startsWith('192.168') || ip.startsWith('10.0') || ip.startsWith('172.16')) {
      return 'text-green-400'; // Internal IP
    }
    return 'text-red-400'; // External IP
  };

  const getPortColor = (port: number) => {
    const safePorts = [80, 443, 22, 53];
    const dangerousPorts = [3389, 21, 23, 135];
    
    if (safePorts.includes(port)) return 'text-green-400';
    if (dangerousPorts.includes(port)) return 'text-red-400';
    return 'text-yellow-400';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          🧱 Level 4: Firewall Rule Puzzle
        </h2>
        <p className="text-gray-300">
          Traffic {currentTrafficIndex + 1} of {trafficData.length} • Score: {levelScore}
        </p>
      </div>

      {/* Level Instructions */}
      <div className="bg-purple-900/20 border border-purple-500/30 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-white font-bold text-sm">?</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-purple-400 mb-2">🛡️ How to Play:</h3>
            <ul className="space-y-1 text-purple-300 text-sm">
              <li>• <strong>Analyze network traffic</strong> - Check source IP, port, and payload</li>
              <li>• <strong>Internal IPs are safer</strong> - 192.168.x.x, 10.x.x.x are usually OK</li>
              <li>• <strong>Watch for dangerous ports</strong> - RDP (3389) from outside = bad news</li>
              <li>• <strong>Make your decision</strong> - Click ✅ ALLOW or 🚫 BLOCK</li>
              <li>• <strong>Protect the network</strong> - You're the digital bouncer at the door!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Traffic Analysis */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
        <div className="bg-gray-900/50 p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-blue-400" />
            <h3 className="text-lg font-semibold">Incoming Network Traffic</h3>
            <div className="ml-auto text-sm text-yellow-400">
              Firewall Decision Required
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Traffic Details */}
          <div className="bg-gray-900/50 p-6 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Source IP:</span>
                  <span className={`font-mono font-bold ${getIPColor(currentTraffic.sourceIP)}`}>
                    {currentTraffic.sourceIP}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Port:</span>
                  <span className={`font-mono font-bold ${getPortColor(currentTraffic.port)}`}>
                    {currentTraffic.port}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Protocol:</span>
                  <span className="font-mono font-bold text-blue-400">
                    {currentTraffic.protocol}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-gray-400 block mb-2">Payload:</span>
                  <div className="bg-gray-800 p-3 rounded border font-mono text-sm">
                    {currentTraffic.payload}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decision Buttons */}
          {!showResult && (
            <div className="flex justify-center space-x-6">
              <button
                onClick={() => handleDecision(true)}
                className="flex items-center space-x-3 px-8 py-4 bg-green-600 hover:bg-green-500 rounded-lg transition-colors font-semibold text-lg"
              >
                <CheckCircle className="w-6 h-6" />
                <span>✅ ALLOW</span>
              </button>
              <button
                onClick={() => handleDecision(false)}
                className="flex items-center space-x-3 px-8 py-4 bg-red-600 hover:bg-red-500 rounded-lg transition-colors font-semibold text-lg"
              >
                <Ban className="w-6 h-6" />
                <span>🚫 BLOCK</span>
              </button>
            </div>
          )}

          {/* Result Display */}
          {showResult && (
            <div className="space-y-4">
              <div className="text-center">
                <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold ${
                  userDecision === currentTraffic.shouldAllow 
                    ? 'bg-green-600/20 text-green-400' 
                    : 'bg-red-600/20 text-red-400'
                }`}>
                  {userDecision === currentTraffic.shouldAllow ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Correct Decision!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5" />
                      <span>Wrong Decision!</span>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">🧠 Analysis:</h4>
                <p className="text-blue-300 text-sm mb-3">
                  <strong>Correct Action:</strong> {currentTraffic.shouldAllow ? 'ALLOW' : 'BLOCK'}
                </p>
                <p className="text-blue-300 text-sm">{currentTraffic.reasoning}</p>
              </div>

              {/* Security Tips */}
              <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-purple-400 mb-2">🛡️ Firewall Tips:</h4>
                <ul className="space-y-1 text-sm text-purple-300">
                  <li>• Internal IPs (192.168.x.x, 10.x.x.x) are usually safer</li>
                  <li>• Common ports: 80 (HTTP), 443 (HTTPS), 22 (SSH), 25 (SMTP)</li>
                  <li>• Block RDP (3389) from external sources</li>
                  <li>• Watch for bulk email traffic from suspicious IPs</li>
                  <li>• When in doubt, err on the side of security!</li>
                </ul>
              </div>

              <div className="text-center">
                <button
                  onClick={nextTraffic}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors font-semibold mx-auto"
                >
                  <span>{currentTrafficIndex < trafficData.length - 1 ? 'Next Traffic' : 'Complete Level'}</span>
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

export default Level4FirewallPuzzle;