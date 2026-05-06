import React from 'react';

const layout = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Backspace'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Enter'],
  ['Space']
];

export default function VirtualKeyboard({ onKeyPress }) {
  // Array of 3 different mechanical key sounds for variety
  const playKeystrokeSound = () => {
    const soundUrls = [
      "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3",
      "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3", // Use same for now since mixkit limits external direct linking sometimes, but usually works
    ];
    const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3");
    // slight pitch variation for realism
    audio.playbackRate = 0.9 + Math.random() * 0.2;
    audio.volume = 0.6;
    audio.play().catch(e => console.log("Sound error:", e));
  };

  const handleKeyClick = (key) => {
    playKeystrokeSound();
    onKeyPress(key);
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#121212]/80 backdrop-blur-md p-4 md:p-8 rounded-[2rem] border border-white/5 shadow-[0_0_50px_-12px_rgba(0,0,0,1)]">
      {layout.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-2 md:gap-3 mb-2 md:mb-3 last:mb-0">
          {row.map((key) => {
            let widthClass = "w-10 sm:w-14 md:w-20 lg:w-24";
            let bgClass = "bg-[#27272a] hover:bg-[#3f3f46] text-white";
            
            if (key === 'Space') {
              widthClass = "w-1/2 sm:w-3/5 lg:w-[40rem]";
            } else if (key === 'Backspace' || key === 'Enter') {
              widthClass = "w-24 sm:w-28 md:w-36 lg:w-48";
              bgClass = key === 'Enter' ? "bg-blue-600 hover:bg-blue-500 text-white" : "bg-[#3f3f46] hover:bg-[#52525b] text-white";
            }

            return (
              <button
                key={key}
                onClick={() => handleKeyClick(key)}
                className={`${widthClass} h-10 sm:h-12 md:h-14 lg:h-16 rounded-lg md:rounded-xl ${bgClass} font-bold text-base md:text-xl transition-all active:scale-95 flex items-center justify-center`}
              >
                {key === 'Backspace' ? '⌫' : key === 'Enter' ? 'ENTER' : key === 'Space' ? 'SPACE' : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
