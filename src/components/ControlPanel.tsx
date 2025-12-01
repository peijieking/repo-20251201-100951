import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useAnimationStore } from '../store/animationStore';

const ControlPanel: React.FC = () => {
  const { isPlaying, currentTime, duration, play, pause, reset } = useAnimationStore();

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    useAnimationStore.getState().setTime(newTime);
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">动画控制</h2>
      </div>

      {/* 进度条 */}
      <div className="mb-4">
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleProgressChange}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>{(currentTime / 1000).toFixed(1)}s</span>
          <span>{(duration / 1000).toFixed(1)}s</span>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex gap-2">
        {!isPlaying ? (
          <button
            onClick={play}
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <Play size={20} />
            开始
          </button>
        ) : (
          <button
            onClick={pause}
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <Pause size={20} />
            暂停
          </button>
        )}

        <button
          onClick={reset}
          className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
        >
          <RotateCcw size={20} />
          回放
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
