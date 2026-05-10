import React, { useState, useEffect } from 'react';
import { Monitor, X, Target, Coffee } from 'lucide-react';
import { usePomodoroStore } from '../store/store';

interface FocusModeProps {
  onClose: () => void;
}

const FocusMode: React.FC<FocusModeProps> = ({ onClose }) => {
  const { currentSession, currentTask } = usePomodoroStore();
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!currentSession) return;

    setTimeLeft(currentSession.timeLeft);

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        if (newTime <= 0) {
          clearInterval(interval);
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentSession]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = currentSession ?
    ((currentSession.duration - timeLeft) / currentSession.duration) * 100 : 0;

  const isWork = currentSession?.type === 'work';

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="text-center">
        {/* Progress Circle */}
        <div className="relative w-64 h-64 mb-8">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              fill="transparent"
              strokeWidth="10"
              className="text-gray-700"
            />
            {/* Progress circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="currentColor"
              fill="transparent"
              strokeWidth="10"
              strokeLinecap="round"
              className="transition-all duration-300"
              strokeDasharray="565.48"
              strokeDashoffset={565.48 - (progress / 100) * 565.48}
              className={isWork ? "text-blue-500" : "text-green-500"}
            />
          </svg>

          {/* Time display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-6xl font-bold font-mono text-white mb-2">
              {formatTime(timeLeft)}
            </div>
            <div className="text-xl text-gray-300">
              {isWork ? '专注时间' : '休息时间'}
            </div>
          </div>
        </div>

        {/* Task Display */}
        {currentTask && (
          <div className="mb-8">
            <p className="text-gray-400 mb-2">正在专注</p>
            <h2 className="text-2xl font-semibold text-white">{currentTask.title}</h2>
            <div className="mt-2 text-gray-400">
              完成 {currentTask.completedPomodoros} / {currentTask.estimatedPomodoros} 番茄
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="max-w-md mx-auto mb-8">
          <p className="text-gray-400">
            {isWork
              ? '保持专注，不要分心。这个番茄钟是为了帮助你更好地完成任务。'
              : '好好休息，让大脑放松。短暂的休息能提高下一轮的效率。'
            }
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            <X size={20} />
            <span>退出专注</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 max-w-xs mx-auto">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">已用时间</p>
            <p className="text-white text-xl font-semibold">
              {formatTime((currentSession?.duration || 0) - timeLeft)}
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">剩余</p>
            <p className="text-white text-xl font-semibold">{formatTime(timeLeft)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FocusMode;