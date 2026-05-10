import React, { useMemo } from 'react';
import { Lightbulb, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { usePomodoroStore } from '../store/store';
import { generateRecommendations, getTodayStats, getFocusTips } from '../utils/pomodoroAlgorithm';

const SmartRecommendations: React.FC = () => {
  const { sessions, settings } = usePomodoroStore();
  const currentTime = new Date();

  // 获取智能推荐
  const recommendations = useMemo(() => {
    return generateRecommendations(sessions, currentTime);
  }, [sessions, currentTime]);

  // 获取今日统计
  const todayStats = useMemo(() => {
    return getTodayStats(sessions, currentTime);
  }, [sessions, currentTime]);

  // 获取专注建议
  const pattern = useMemo(() => {
    return {
      avgWorkDuration: 25,
      avgBreakDuration: 5,
      peakProductivityHours: [9, 10, 14, 15],
      lowEnergyPeriods: [13, 14, 18, 19, 20],
      consistencyScore: 75
    };
  }, []);

  const tips = useMemo(() => {
    return getFocusTips(pattern, todayStats);
  }, [pattern, todayStats]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} 分钟`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours} 小时 ${remainingMinutes} 分钟`;
  };

  const getEnergyLevelColor = (level: 'high' | 'medium' | 'low') => {
    switch (level) {
      case 'high': return 'text-green-500 bg-green-100 dark:bg-green-900/20';
      case 'medium': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20';
      case 'low': return 'text-red-500 bg-red-100 dark:bg-red-900/20';
    }
  };

  const getEnergyLevelText = (level: 'high' | 'medium' | 'low') => {
    switch (level) {
      case 'high': return '高效';
      case 'medium': return '正常';
      case 'low': return '低效';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 智能推荐 */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Lightbulb className="mr-2" />
          智能推荐
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.slice(0, 3).map((rec, index) => (
            <div
              key={index}
              className="p-4 border rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">
                  {rec.optimalStartTime === currentTime ? '立即开始' : formatTime(rec.optimalStartTime)}
                </span>
                <span className={`px-2 py-1 rounded text-xs ${getEnergyLevelColor(rec.energyLevel)}`}>
                  {getEnergyLevelText(rec.energyLevel)}
                </span>
              </div>
              <h3 className="font-semibold mb-1">
                {formatDuration(rec.workDuration)} 工作
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {rec.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 今日状态 */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Clock className="mr-2" />
          今日状态
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">{todayStats.completedPomodoros}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">已完成番茄</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-500">
              {Math.round(todayStats.totalWorkTime / 3600)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">工作小时</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">
              {todayStats.isOnBreak
                ? <span className="text-green-500">休息中</span>
                : todayStats.isWorking
                ? <span className="text-blue-500">工作中</span>
                : <span className="text-gray-500">未开始</span>}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">当前状态</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">{pattern.consistencyScore}%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">一致性</p>
          </div>
        </div>
      </div>

      {/* 专注建议 */}
      {tips.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <TrendingUp className="mr-2" />
            专注建议
          </h2>

          <div className="space-y-3">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 工作模式分析 */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Clock className="mr-2" />
          工作模式分析
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-3">高效时段</h3>
            <div className="flex flex-wrap gap-2">
              {pattern.peakProductivityHours.map((hour, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-full text-sm"
                >
                  {hour}:00
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">低能时段</h3>
            <div className="flex flex-wrap gap-2">
              {pattern.lowEnergyPeriods.map((hour, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-full text-sm"
                >
                  {hour}:00
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">平均工作时长</p>
              <p className="font-semibold">{pattern.avgWorkDuration} 分钟</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">平均休息时长</p>
              <p className="font-semibold">{pattern.avgBreakDuration} 分钟</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartRecommendations;