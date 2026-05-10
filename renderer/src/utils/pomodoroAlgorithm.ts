import { format, isToday, startOfDay, endOfDay, subDays } from 'date-fns';
import { PomodoroSession } from '../store/store';

interface UserPattern {
  avgWorkDuration: number; // 平均工作时长（分钟）
  avgBreakDuration: number; // 平均休息时长（分钟）
  peakProductivityHours: number[]; // 高效时间段
  lowEnergyPeriods: number[]; // 低能时间段
  consistencyScore: number; // 一致性评分（0-100）
}

interface Recommendation {
  workDuration: number;
  breakDuration: number;
  optimalStartTime: Date;
  energyLevel: 'high' | 'medium' | 'low';
  reason: string;
}

// 分析用户工作模式
export function analyzeUserPattern(sessions: PomodoroSession[]): UserPattern {
  const workSessions = sessions.filter(s => s.type === 'work' && s.completed);

  if (workSessions.length === 0) {
    return {
      avgWorkDuration: 25,
      avgBreakDuration: 5,
      peakProductivityHours: [9, 10, 14, 15],
      lowEnergyPeriods: [13, 14, 18, 19, 20],
      consistencyScore: 50
    };
  }

  // 计算平均工作时长
  const avgWorkDuration = workSessions.reduce((sum, session) => {
    return sum + (session.duration / 60); // 转换为分钟
  }, 0) / workSessions.length;

  // 计算平均休息时长
  const breakSessions = sessions.filter(s => s.type === 'shortBreak' && s.completed);
  const avgBreakDuration = breakSessions.length > 0
    ? breakSessions.reduce((sum, session) => sum + (session.duration / 60), 0) / breakSessions.length
    : 5;

  // 分析工作时间分布
  const hourCounts: { [hour: number]: number } = {};
  workSessions.forEach(session => {
    const hour = session.startTime.getHours();
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  });

  // 找出高效时间段（前2个最高频的小时）
  const sortedHours = Object.entries(hourCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 2)
    .map(([hour]) => parseInt(hour));

  // 找出低能时间段（频率最低的2-3个小时）
  const lowHours = Object.entries(hourCounts)
    .sort(([,a], [,b]) => a - b)
    .slice(0, 3)
    .map(([hour]) => parseInt(hour));

  // 计算一致性评分
  const durations = workSessions.map(s => s.duration);
  const mean = durations.reduce((a, b) => a + b, 0) / durations.length;
  const variance = durations.reduce((sum, duration) => sum + Math.pow(duration - mean, 2), 0) / durations.length;
  const stdDev = Math.sqrt(variance);
  const consistencyScore = Math.max(0, 100 - (stdDev / mean) * 100);

  return {
    avgWorkDuration: Math.round(avgWorkDuration),
    avgBreakDuration: Math.round(avgBreakDuration),
    peakProductivityHours: sortedHours,
    lowEnergyPeriods: lowHours,
    consistencyScore: Math.round(consistencyScore)
  };
}

// 获取当前能量水平
function getCurrentEnergyLevel(pattern: UserPattern, currentHour: number): 'high' | 'medium' | 'low' {
  if (pattern.lowEnergyPeriods.includes(currentHour)) {
    return 'low';
  }
  if (pattern.peakProductivityHours.includes(currentHour)) {
    return 'high';
  }
  return 'medium';
}

// 推荐工作时长
function recommendWorkDuration(pattern: UserPattern, currentHour: number): number {
  const energyLevel = getCurrentEnergyLevel(pattern, currentHour);

  switch (energyLevel) {
    case 'high':
      return Math.min(40, pattern.avgWorkDuration + 5); // 高能量时延长5分钟
    case 'low':
      return Math.max(15, pattern.avgWorkDuration - 5); // 低能量时缩短5分钟
    default:
      return pattern.avgWorkDuration;
  }
}

// 推荐休息时长
function recommendBreakDuration(pattern: UserPattern, consecutivePomodoros: number): number {
  if (consecutivePomodoros >= 4) {
    return pattern.avgBreakDuration * 2; // 每4个番茄长休息
  }
  if (consecutivePomodoros >= 2) {
    return pattern.avgBreakDuration + 2; // 每2个番茄稍长休息
  }
  return pattern.avgBreakDuration;
}

// 生成智能推荐
export function generateRecommendations(
  sessions: PomodoroSession[],
  currentTime: Date = new Date()
): Recommendation[] {
  const pattern = analyzeUserPattern(sessions);
  const recommendations: Recommendation[] = [];

  // 基于当前时间的推荐
  const currentHour = currentTime.getHours();
  const energyLevel = getCurrentEnergyLevel(pattern, currentHour);

  recommendations.push({
    workDuration: recommendWorkDuration(pattern, currentHour),
    breakDuration: recommendBreakDuration(pattern, 0),
    optimalStartTime: currentTime,
    energyLevel,
    reason: `当前${energyLevel === 'high' ? '高效' : energyLevel === 'low' ? '低效' : '正常'}时段，建议${recommendWorkDuration(pattern, currentHour)}分钟工作`
  });

  // 生成未来一天的推荐时间
  for (let i = 1; i <= 3; i++) {
    const futureTime = new Date(currentTime.getTime() + i * 60 * 60 * 1000); // 每小时一个推荐
    const futureHour = futureTime.getHours();
    const futureEnergyLevel = getCurrentEnergyLevel(pattern, futureHour);

    recommendations.push({
      workDuration: recommendWorkDuration(pattern, futureHour),
      breakDuration: recommendBreakDuration(pattern, 0),
      optimalStartTime: futureTime,
      energyLevel: futureEnergyLevel,
      reason: `${i}小时后是${futureEnergyLevel === 'high' ? '高效' : futureEnergyLevel === 'low' ? '低效' : '正常'}时段`
    });
  }

  return recommendations;
}

// 获取今日统计
export function getTodayStats(sessions: PomodoroSession[], currentTime: Date = new Date()) {
  const startToday = startOfDay(currentTime);
  const endToday = endOfDay(currentTime);

  const todaySessions = sessions.filter(session =>
    session.startTime >= startToday && session.startTime <= endToday
  );

  const completedPomodoros = todaySessions.filter(s => s.completed && s.type === 'work').length;
  const totalWorkTime = todaySessions
    .filter(s => s.completed && s.type === 'work')
    .reduce((sum, s) => sum + s.duration, 0);

  const lastSession = todaySessions.sort((a, b) =>
    new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
  )[0];

  return {
    completedPomodoros,
    totalWorkTime,
    lastSessionType: lastSession?.type,
    lastSessionTime: lastSession?.startTime,
    isOnBreak: lastSession?.type === 'shortBreak' || lastSession?.type === 'longBreak',
    isWorking: lastSession?.type === 'work' && !lastSession.completed
  };
}

// 获取专注建议
export function getFocusTips(pattern: UserPattern, todayStats: ReturnType<typeof getTodayStats>): string[] {
  const tips: string[] = [];

  if (pattern.consistencyScore < 60) {
    tips.push('建议保持规律的番茄钟节奏，提高工作一致性');
  }

  if (todayStats.completedPomodoros > 8) {
    tips.push('今天已经完成了很多番茄钟，注意适当休息，避免过度疲劳');
  }

  if (todayStats.totalWorkTime > 4 * 60 * 60) { // 超过4小时
    tips.push('工作时间较长，建议增加休息频率');
  }

  const now = new Date();
  const currentHour = now.getHours();
  if (pattern.lowEnergyPeriods.includes(currentHour) && todayStats.completedPomodoros < 2) {
    tips.push('现在是低能时段，建议安排简单或重复性工作');
  }

  if (pattern.peakProductivityHours.includes(currentHour) && todayStats.completedPomodoros === 0) {
    tips.push('现在是你的高效时段，建议安排重要或困难的工作');
  }

  return tips;
}