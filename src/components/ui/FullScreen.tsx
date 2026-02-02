import React, { useState, useEffect } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react'; 

const FullScreenToggle = () => {
  const [isFull, setIsFull] = useState(false);


  useEffect(() => {
    const handler = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const toggleScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <button
      onClick={toggleScreen}
      className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 focus:outline-none"
      title={isFull ? "Exit Full Screen" : "Enter Full Screen"}
    >
      {isFull ? (
        <Minimize2 size={20} className="text-blue-500" />
      ) : (
        <Maximize2 size={20} className="text-gray-600 dark:text-gray-300" />
      )}
    </button>
  );
};

export default FullScreenToggle;