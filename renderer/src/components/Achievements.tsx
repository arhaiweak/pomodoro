import React, { useEffect, useState } from 'react';
import { Trophy, Star, Target, Zap, Calendar, Award, Fire, Clock } from 'lucide-react';
import { usePomodoroStore } from '../store/store';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  unlocked: boolean;
  progress?: number;
  total?: number;
  unlockedAt?: Date;
}

const Achievements: React.FC = () => {
  const { sessions, tasks, settings } = usePomodoroStore();
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    calculateAchievements();
  }, [sessions, tasks, settings]);

  const calculateAchievements = () => {
    // 计算各项成就
    const totalPomodoros = sessions.filter(s => s.completed && s.type === 'work').length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const totalTasks = tasks.length;
    const workSessions = sessions.filter(s => s.completed && s.type === 'work');
    const consecutiveDays = calculateConsecutiveDays(sessions);
    const totalWorkTime = workSessions.reduce((sum, s) => sum + s.duration, 0);

    const newAchievements: Achievement[] = [
      // 初级成就
      {
        id: 'first-pomodoro',
        title: '初试牛刀',
        description: '完成第一个番茄钟',
        icon: Star,
        unlocked: totalPomodoros >= 1,
        unlockedAt: sessions.find(s => s.completed && s.type === 'work')?.endTime
      },
      {
        id: 'five-pomodoros',
        title: '小有成就',
        description: '完成5个番茄钟',
        icon: Zap,
        unlocked: totalPomodoros >= 5,
        unlockedAt: sessions.filter(s => s.completed && s.type === 'work').length >= 5
          ? sessions[sessions.length - 5]?.endTime
          : undefined
      },
      {
        id: 'task-completion',
        title: '任务达人',
        description: '完成第一个任务',
        icon: Target,
        unlocked: completedTasks >= 1,
        unlockedAt: tasks.find(t => t.completed)?.createdAt
      },

      // 中级成就
      {
        id: 'twenty-pomodoros',
        title: '专注不懈',
        description: '完成20个番茄钟',
        icon: Calendar,
        unlocked: totalPomodoros >= 20,
        unlockedAt: totalPomodoros >= 20
          ? workSessions[totalPomodoros - 1]?.endTime
          : undefined
      },
      {
        id: 'ten-tasks',
        title: '任务大师',
        description: '完成10个任务',
        icon: Award,
        unlocked: completedTasks >= 10,
        unlockedAt: completedTasks >= 10
          ? tasks[completedTasks - 1]?.createdAt
          : undefined
      },
      {
        id: 'streak-week',
        title: '连续一周',
        description: '连续7天使用番茄钟',
        icon: Fire,
        unlocked: consecutiveDays >= 7,
        unlockedAt: consecutiveDays >= 7 ? new Date() : undefined
      },

      // 高级成就
      {
        id: 'hundred-pomodoros',
        title: '时间管理大师',
        description: '完成100个番茄钟',
        icon: Trophy,
        unlocked: totalPomodoros >= 100,
        unlockedAt: totalPomodoros >= 100
          ? workSessions[totalPomodoros - 1]?.endTime
          : undefined
      },
      {
        id: 'work-hour-master',
        title: '工作狂人',
        description: '累计工作10小时',
        icon: Clock,
        unlocked: totalWorkTime >= 10 * 60 * 60, // 10小时转换为秒
        unlockedAt: totalWorkTime >= 10 * 60 * 60 ? new Date() : undefined
      },
      {
        id: 'perfect-day',
        title: '完美一天',
        description: '一天完成10个番茄钟',
        icon: Star,
        unlocked: false, // 需要按天统计
        progress: getDailyPomodoros(new Date()),
        total: 10
      }
    ];

    setAchievements(newAchievements);
  };

  const calculateConsecutiveDays = (sessions: any[]): number => {
    if (sessions.length === 0) return 0;

    const sessionDates = sessions
      .filter(s => s.completed)
      .map(s => new Date(s.startTime).toDateString())
      .filter((date, index, arr) => arr.indexOf(date) === index)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    let consecutive = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (const dateStr of sessionDates) {
      const sessionDate = new Date(dateStr);
      sessionDate.setHours(0, 0, 0, 0);

      const diffDays = Math.floor((currentDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays === consecutive) {
        consecutive++;
      } else if (diffDays === consecutive + 1) {
        consecutive = 1;
      } else {
        break;
      }
      currentDate = sessionDate;
    }

    return consecutive;
  };

  const getDailyPomodoros = (date: Date): number => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return sessions.filter(s =>
      s.completed &&
      s.type === 'work' &&
      s.startTime >= startOfDay &&
      s.startTime <= endOfDay
    ).length;
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => {
    const Icon = achievement.icon;

    return (
      <div
        className={`p-4 rounded-lg transition-all duration-300 ${
          achievement.unlocked
            ? 'bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-300 dark:border-yellow-700'
            : 'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 opacity-60'
        }`}
      >
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded-lg ${
            achievement.unlocked
              ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
          }`}>
            <Icon size={24} />
          </div>
          <div className="flex-1">
            <h3 className={`font-semibold ${
              achievement.unlocked ? 'text-yellow-800 dark:text-yellow-200' : 'text-gray-600 dark:text-gray-400'
            }`}>
              {achievement.title}
              {achievement.unlocked && (
                <span className="ml-2 text-xs bg-yellow-500 text-white px-2 py-1 rounded-full">
                  已解锁
                </span>
              )}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {achievement.description}
            </p>
            {achievement.progress !== undefined && achievement.total !== undefined && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>进度</span>
                  <span>{achievement.progress}/{achievement.total}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                  />
                </div>
              </div>
            )}
            {achievement.unlockedAt && (
              <p className="text-xs text-gray-500 mt-2">
                解锁于 {new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* 成就统计 */}
      <div className="card mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center">
              <Trophy className="mr-2 text-yellow-500" />
              成就系统
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              已解锁 {unlockedCount} / {totalCount} 个成就
            </p>
          </div>
          <div className="text-3xl font-bold text-yellow-500">
            {Math.round((unlockedCount / totalCount) * 100)}%
          </div>
        </div>

        {/* 进度条 */}
        <div className="mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* 成就列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>

      {/* 成就提示 */}
      {unlockedCount < totalCount && (
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            继续使用番茄钟，解锁更多成就！完成更多任务和番茄钟来获得奖励。
          </p>
        </div>
      )}
    </div>
  );
};

export default Achievements;