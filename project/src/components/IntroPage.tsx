import React, { useState } from 'react';
import { Shield, Play, Zap, Brain, Lock, MessageCircle, Siren as Firewall, Bug, Trophy, ArrowRight, Star } from 'lucide-react';

interface IntroPageProps {
  onStartGame: () => void;
}

const IntroPage: React.FC<IntroPageProps> = ({ onStartGame }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Welcome to Hack or Wack!",
      subtitle: "The Ultimate Cybersecurity Learning Game",
      content: "Ready to become a digital warrior? Learn cybersecurity through interactive challenges, sarcastic AI mentorship, and real-world scenarios that'll make you laugh while you learn!",
      icon: Shield,
      color: "from-green-400 to-blue-400"
    },
    {
      title: "Meet HackBot420",
      subtitle: "Your Sarcastic Cybersecurity Sensei",
      content: "I'm HackBot420, your Gen-Z AI mentor who's gonna roast your digital security skills harder than a Twitter reply section. Don't worry bestie, I'll teach you everything you need to know about staying safe online! 💀",
      icon: Brain,
      color: "from-purple-400 to-pink-400"
    },
    {
      title: "7 Epic Levels Await",
      subtitle: "From Noob to Cybersecurity Pro",
      content: "Master email phishing detection, password security, social engineering defense, firewall configuration, malware analysis, and even AI prompt injection attacks. Each level gets progressively more challenging!",
      icon: Trophy,
      color: "from-yellow-400 to-red-400"
    },
    {
      title: "Learn Through Play",
      subtitle: "Real Skills, Real Fun",
      content: "No boring lectures here! Every challenge is based on real cybersecurity threats you'll face online. Make mistakes, learn from them, and level up your digital defense game while having a blast!",
      icon: Zap,
      color: "from-blue-400 to-cyan-400"
    }
  ];

  const levels = [
    { name: "Phish & Chips", icon: Brain, description: "Spot fake emails" },
    { name: "Password Roast", icon: Lock, description: "Test password strength" },
    { name: "Chat Trap", icon: MessageCircle, description: "Avoid social engineering" },
    { name: "Firewall Fortress", icon: Firewall, description: "Configure network defense" },
    { name: "Malware Hunter", icon: Bug, description: "Identify threats" },
    { name: "Prompt Injection", icon: Zap, description: "Hack AI systems" },
    { name: "Make Your Own Phish", icon: Trophy, description: "Bonus villain round" }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const currentSlideData = slides[currentSlide];
  const Icon = currentSlideData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <div className="p-6">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-green-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Hack or Wack!
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-4xl w-full">
            {/* Slide Content */}
            <div className="text-center mb-12">
              <div className="mb-8">
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r ${currentSlideData.color} p-1 mb-6`}>
                  <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center">
                    <Icon className="w-12 h-12 text-white" />
                  </div>
                </div>
              </div>
              
              <h2 className={`text-5xl font-bold mb-4 bg-gradient-to-r ${currentSlideData.color} bg-clip-text text-transparent`}>
                {currentSlideData.title}
              </h2>
              
              <h3 className="text-2xl text-gray-300 mb-6">
                {currentSlideData.subtitle}
              </h3>
              
              <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
                {currentSlideData.content}
              </p>
            </div>

            {/* Level Preview (only on last slide) */}
            {currentSlide === slides.length - 1 && (
              <div className="mb-12">
                <h4 className="text-xl font-semibold text-center mb-6 text-gray-300">
                  🎮 Game Levels Preview
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {levels.slice(0, 4).map((level, index) => {
                    const LevelIcon = level.icon;
                    return (
                      <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500/50 transition-colors">
                        <LevelIcon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                        <h5 className="font-semibold text-white text-sm mb-1">{level.name}</h5>
                        <p className="text-xs text-gray-400">{level.description}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 max-w-3xl mx-auto">
                  {levels.slice(4).map((level, index) => {
                    const LevelIcon = level.icon;
                    return (
                      <div key={index + 4} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 text-center hover:border-blue-500/50 transition-colors">
                        <LevelIcon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                        <h5 className="font-semibold text-white text-sm mb-1">{level.name}</h5>
                        <p className="text-xs text-gray-400">{level.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
                <span>Previous</span>
              </button>

              {/* Slide Indicators */}
              <div className="flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-blue-400' : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              {currentSlide < slides.length - 1 ? (
                <button
                  onClick={nextSlide}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={onStartGame}
                  className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 rounded-lg transition-all transform hover:scale-105 font-bold text-lg"
                >
                  <Play className="w-6 h-6" />
                  <span>Start Game!</span>
                  <Star className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 text-center">
          <p className="text-gray-500 text-sm">
            🛡️ Learn cybersecurity through interactive challenges • Built for digital warriors • Stay safe online! 🔐
          </p>
        </div>
      </div>
    </div>
  );
};

export default IntroPage;