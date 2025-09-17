import React, { useState, useEffect, useCallback } from 'react';
import { Volume2 } from 'lucide-react';

interface DrumPad {
  id: string;
  key: string;
  name: string;
  src: string;
}

const drumPads: DrumPad[] = [
  {
    id: 'Q',
    key: 'Q',
    name: 'Heater 1',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3'
  },
  {
    id: 'W',
    key: 'W',
    name: 'Heater 2',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3'
  },
  {
    id: 'E',
    key: 'E',
    name: 'Heater 3',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3'
  },
  {
    id: 'A',
    key: 'A',
    name: 'Heater 4',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3'
  },
  {
    id: 'S',
    key: 'S',
    name: 'Clap',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3'
  },
  {
    id: 'D',
    key: 'D',
    name: 'Open HH',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3'
  },
  {
    id: 'Z',
    key: 'Z',
    name: 'Kick n Hat',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3'
  },
  {
    id: 'X',
    key: 'X',
    name: 'Kick',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3'
  },
  {
    id: 'C',
    key: 'C',
    name: 'Closed HH',
    src: 'https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3'
  }
];

function App() {
  const [display, setDisplay] = useState<string>('Ready to Rock!');
  const [activePad, setActivePad] = useState<string | null>(null);

  const playSound = useCallback((padId: string) => {
    const audio = document.getElementById(padId) as HTMLAudioElement;
    const pad = drumPads.find(p => p.id === padId);
    
    if (audio && pad) {
      audio.currentTime = 0;
      audio.play();
      setDisplay(pad.name);
      setActivePad(padId);
      
      setTimeout(() => {
        setActivePad(null);
      }, 150);
    }
  }, []);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      const pad = drumPads.find(p => p.key === key);
      if (pad) {
        playSound(pad.id);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [playSound]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div 
        id="drum-machine" 
        className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700 backdrop-blur-sm"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Volume2 className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl font-bold text-white tracking-wide">
              Drum Machine
            </h1>
          </div>
          <div 
            id="display" 
            className="bg-black rounded-lg p-4 text-center border-2 border-purple-500 shadow-lg min-h-[60px] flex items-center justify-center"
          >
            <span className="text-purple-300 text-xl font-mono tracking-wider">
              {display}
            </span>
          </div>
        </div>

        {/* Drum Pads Grid */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
          {drumPads.map((pad) => (
            <button
              key={pad.id}
              id={pad.name.replace(/\s+/g, '-')}
              className={`drum-pad relative bg-gradient-to-br from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white font-bold text-2xl rounded-xl border-2 border-gray-600 hover:border-purple-400 transition-all duration-150 shadow-lg hover:shadow-xl active:scale-95 h-20 w-20 md:h-24 md:w-24 ${
                activePad === pad.id 
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 border-purple-300 shadow-purple-400/50 shadow-lg scale-95' 
                  : ''
              }`}
              onClick={() => playSound(pad.id)}
            >
              <span className="relative z-10">{pad.key}</span>
              <audio
                className="clip"
                id={pad.id}
                src={pad.src}
                preload="auto"
              />
              
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-xl bg-purple-400 opacity-0 transition-opacity duration-150 ${
                activePad === pad.id ? 'opacity-20' : ''
              }`} />
            </button>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p className="mb-2">Click the pads or use your keyboard</p>
          <div className="flex flex-wrap justify-center gap-2">
            {drumPads.map((pad, index) => (
              <span 
                key={pad.id}
                className="bg-gray-700 px-2 py-1 rounded text-xs border border-gray-600"
              >
                {pad.key}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;