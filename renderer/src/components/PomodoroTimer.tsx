import React, { useEffect } from 'react';
import { Timer, Play, Pause, Square, RotateCcw, ListTodo, Monitor } from 'lucide-react';
import { usePomodoroStore } from '../store/store';
import { formatTime } from '../utils/timeUtils';
import { getStartMotivation } from '../utils/motivationalQuotes';
import FocusMode from './FocusMode';

const PomodoroTimer: React.FC = () => {
  const [showFocusMode, setShowFocusMode] = useState(false);
  const [motivationalQuote, setMotivationalQuote] = useState(getStartMotivation());
  const {
    currentSession,
    isRunning,
    isPaused,
    startSession,
    pauseSession,
    resumeSession,
    resetSession,
    completeSession,
    settings,
    tasks,
    currentTask
  } = usePomodoroStore();

  const progress = currentSession ? ((currentSession.duration - currentSession.timeLeft) / currentSession.duration) * 100 : 0;
  const circumference = 2 * Math.PI * 90; // radius = 90
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    // Auto start next session if enabled
    if (completeSession && currentSession?.type === 'work' && settings.autoStartBreaks) {
      setTimeout(() => {
        startSession(currentSession.type === 'work' ? 'shortBreak' : 'work');
      }, 1000);
    }
  }, [completeSession]);

  const handleStart = () => {
    if (currentSession && isPaused) {
      resumeSession();
      return;
    }

    // 更新激励语录
    setMotivationalQuote(getStartMotivation());

    const type = currentTask ? 'work' : 'shortBreak';
    startSession(type);
  };

  const formatSessionType = (type: 'work' | 'shortBreak' | 'longBreak') => {
    switch (type) {
      case 'work': return '工作时间';
      case 'shortBreak': return '短休息';
      case 'longBreak': return '长休息';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timer Display */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="relative flex items-center justify-center">
              <svg className="w-64 h-64" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle
                  className="text-gray-200 dark:text-gray-700"
                  strokeWidth="10"
                  stroke="currentColor"
                  fill="transparent"
                  r="90"
                  cx="100"
                  cy="100"
                />
                {/* Progress circle */}
                {currentSession && (
                  <circle
                    className="progress-ring-circle text-blue-500"
                    strokeWidth="10"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="90"
                    cx="100"
                    cy="100"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                )}
                {/* Center text */}
                <text
                  x="100"
                  y="90"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-4xl font-bold fill-current dark:text-gray-100"
                >
                  {currentSession ? formatTime(currentSession.timeLeft) : '25:00'}
                </text>
                <text
                  x="100"
                  y="115"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-lg fill-current text-gray-500 dark:text-gray-400"
                >
                  {currentSession ? formatSessionType(currentSession.type) : '准备开始'}
                </text>
              </svg>
            </div>

            {/* Motivational Quote */}
            <div className="mt-6 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-center text-blue-700 dark:text-blue-300 italic">
                  "{motivationalQuote}"
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-8 flex justify-center space-x-4">
              {!isRunning && !isPaused ? (
                <button
                  onClick={handleStart}
                  className="btn-primary flex items-center space-x-2"
                  disabled={!currentTask && tasks.length === 0}
                >
                  <Play size={20} />
                  <span>开始</span>
                </button>
              ) : (
                <>
                  {isRunning ? (
                    <>
                      <button
                        onClick={pauseSession}
                        className="btn-secondary flex items-center space-x-2"
                      >
                        <Pause size={20} />
                        <span>暂停</span>
                      </button>
                      <button
                        onClick={() => setShowFocusMode(true)}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <Monitor size={20} />
                        <span>专注模式</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={resumeSession}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <Play size={20} />
                        <span>继续</span>
                      </button>
                      <button
                        onClick={() => setShowFocusMode(true)}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <Monitor size={20} />
                        <span>专注模式</span>
                      </button>
                    </>
                  )}
                  <button
                    onClick={resetSession}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <RotateCcw size={20} />
                    <span>重置</span>
                  </button>
                </>
              )}
            </div>

            {/* Current Task */}
            {currentTask && (
              <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">当前任务</p>
                <h3 className="text-lg font-semibold">{currentTask.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  已完成 {currentTask.completedPomodoros} / {currentTask.estimatedPomodoros} 番茄
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Task Selection */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <ListTodo size={20} className="mr-2" />
              选择任务
            </h2>

            {tasks.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                暂无任务，请先添加任务
              </p>
            ) : (
              <div className="space-y-2">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => {
                      usePomodoroStore.getState().setCurrentTask(task);
                    }}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      currentTask?.id === task.id
                        ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500'
                        : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${task.completed ? 'line-through text-gray-500' : ''}`}>
                        {task.title}
                      </span>
                      <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">
                        {task.completedPomodoros}/{task.estimatedPomodoros}
                      </span>
                    </div>
                    {task.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {task.description}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Focus Mode Modal */}
        {showFocusMode && currentSession && (
          <FocusMode onClose={() => setShowFocusMode(false)} />
        )}
      </div>
    </div>
  );
};

export default PomodoroTimer;