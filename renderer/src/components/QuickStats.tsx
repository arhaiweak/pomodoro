import React from 'react';
import { usePomodoroStore } from '../store/store';
import { getTodayStats } from '../utils/pomodoroAlgorithm';
import { Timer, CheckCircle, Target, TrendingUp } from 'lucide-react';

const QuickStats: React.FC = () => {
  const { sessions, tasks } = usePomodoroStore();
  const todayStats = getTodayStats(sessions);
  const completedTasks = tasks.filter(t => t.completed).length;

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes}分钟`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}小时${remainingMinutes}分钟`;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* 今日番茄 */}
      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <Timer className="mx-auto w-8 h-8 text-blue-500 mb-2" />
        <p className="text-2xl font-bold text-blue-600">{todayStats.completedPomodoros}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">今日番茄</p>
      </div>

      {/* 工作时长 */}
      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
        <CheckCircle className="mx-auto w-8 h-8 text-green-500 mb-2" />
        <p className="text-2xl font-bold text-green-600">{formatDuration(todayStats.totalWorkTime / 60)}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">工作时长</p>
      </div>

      {/* 任务进度 */}
      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
        <Target className="mx-auto w-8 h-8 text-purple-500 mb-2" />
        <p className="text-2xl font-bold text-purple-600">{completedTasks}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">完成任务</p>
      </div>

      {/* 连续番茄 */}
      <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
        <TrendingUp className="mx-auto w-8 h-8 text-orange-500 mb-2" />
        <p className="text-2xl font-bold text-orange-600">
          {todayStats.completedPomodoros > 0 ? '🔥' : '0'}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">连续番茄</p>
      </div>
    </div>
  );
};

export default QuickStats;