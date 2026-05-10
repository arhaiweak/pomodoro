import React, { useMemo } from 'react';
import { BarChart3, Clock, Target, TrendingUp } from 'lucide-react';
import { usePomodoroStore } from '../store/store';
import { format, startOfDay, endOfDay, isToday, subDays } from 'date-fns';

const Statistics: React.FC = () => {
  const { sessions, tasks } = usePomodoroStore();

  // Calculate statistics
  const stats = useMemo(() => {
    const today = new Date();
    const startToday = startOfDay(today);
    const endToday = endOfDay(today);

    const todaySessions = sessions.filter(session =>
      session.startTime >= startToday && session.startTime <= endToday
    );

    const totalSessions = sessions.length;
    const completedPomodoros = sessions.filter(s => s.completed && s.type === 'work').length;
    const completedSessions = sessions.filter(s => s.completed).length;
    const totalWorkTime = sessions
      .filter(s => s.type === 'work' && s.completed)
      .reduce((sum, s) => sum + s.duration, 0);

    const completedTasks = tasks.filter(t => t.completed).length;
    const totalTaskPomodoros = tasks.reduce((sum, t) => sum + t.estimatedPomodoros, 0);
    const completedTaskPomodoros = tasks.reduce((sum, t) => sum + t.completedPomodoros, 0);

    return {
      today: {
        sessions: todaySessions.length,
        completedPomodoros: todaySessions.filter(s => s.completed && s.type === 'work').length,
        workTime: todaySessions
          .filter(s => s.completed && s.type === 'work')
          .reduce((sum, s) => sum + s.duration, 0)
      },
      total: {
        sessions: totalSessions,
        completedPomodoros,
        completedSessions,
        workTime: totalWorkTime,
        completedTasks,
        totalTaskPomodoros,
        completedTaskPomodoros
      },
      productivity: {
        completionRate: totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0,
        taskCompletionRate: totalTaskPomodoros > 0 ? (completedTaskPomodoros / totalTaskPomodoros) * 100 : 0
      }
    };
  }, [sessions, tasks]);

  // Generate last 7 days data for chart
  const last7DaysData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dayStart = startOfDay(date);
      const dayEnd = endOfDay(date);

      const daySessions = sessions.filter(session =>
        session.startTime >= dayStart && session.startTime <= dayEnd
      );

      days.push({
        date: format(date, 'MM/dd'),
        weekday: format(date, 'EEE'),
        pomodoros: daySessions.filter(s => s.completed && s.type === 'work').length
      });
    }
    return days;
  }, [sessions]);

  // Format minutes to hours and minutes
  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} 分钟`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours} 小时 ${remainingMinutes} 分钟`;
  };

  // Simple bar chart component
  const BarChart: React.FC<{ data: typeof last7DaysData }> = ({ data }) => {
    const maxPomodoros = Math.max(...data.map(d => d.pomodoros), 1);

    return (
      <div className="space-y-2">
        {data.map((day, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div className="w-12 text-sm text-gray-600 dark:text-gray-400">
              {day.date}
            </div>
            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-6 relative overflow-hidden">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${(day.pomodoros / maxPomodoros) * 100}%` }}
              />
            </div>
            <div className="w-8 text-sm font-medium text-right">
              {day.pomodoros}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Today's Stats */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Clock className="mr-2" />
          今日统计
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-500">{stats.today.sessions}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">总番茄数</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-500">{stats.today.completedPomodoros}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">已完成</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-500">
              {Math.round(stats.today.workTime / 60)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">工作分钟</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-500">
              {stats.today.sessions > 0
                ? Math.round((stats.today.completedPomodoros / stats.today.sessions) * 100)
                : 0}%
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">完成率</p>
          </div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <BarChart3 className="mr-2" />
          最近7天
        </h2>
        <BarChart data={last7DaysData} />
      </div>

      {/* Total Statistics */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Target className="mr-2" />
          总体统计
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-3">番茄钟统计</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">总番茄数</span>
                <span className="font-semibold">{stats.total.sessions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">已完成番茄</span>
                <span className="font-semibold text-green-500">{stats.total.completedPomodoros}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">完成率</span>
                <span className="font-semibold text-blue-500">{Math.round(stats.productivity.completionRate)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">总工作时长</span>
                <span className="font-semibold">{formatDuration(stats.total.workTime / 60)}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">任务统计</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">总任务数</span>
                <span className="font-semibold">{tasks.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">已完成任务</span>
                <span className="font-semibold text-green-500">{stats.total.completedTasks}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">任务完成率</span>
                <span className="font-semibold text-blue-500">{Math.round(stats.productivity.taskCompletionRate)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">任务番茄进度</span>
                <span className="font-semibold">{stats.total.completedTaskPomodoros} / {stats.total.totalTaskPomodoros}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Productivity Insights */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <TrendingUp className="mr-2" />
          效率分析
        </h2>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="font-medium text-blue-700 dark:text-blue-300">专注度分析</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {stats.total.sessions > 0
                ? stats.productivity.completionRate > 80
                  ? '您的专注度很高！保持这个节奏！'
                  : stats.productivity.completionRate > 60
                  ? '专注度良好，还有提升空间'
                  : '可以尝试减少干扰，提高专注度'
                : '开始记录您的专注时间'}
            </p>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="font-medium text-green-700 dark:text-green-300">任务完成情况</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {tasks.length > 0
                ? stats.total.completedTasks > 0
                  ? `您已完成 ${stats.total.completedTasks} 个任务，继续加油！`
                  : '开始完成您的第一个任务吧！'
                : '添加任务开始您的番茄之旅'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;