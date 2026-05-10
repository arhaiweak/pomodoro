// 激励语录
export const motivationalQuotes = [
  // 工作相关
  "专注当下的每一分钟，成就未来的每一步。",
  "今天的努力，是明天成功的基础。",
  "时间不等人，抓住每一刻。",
  "专注是最好的效率。",
  "把简单的事情做好就是不简单。",

  // 休息相关
  "适当的休息是为了更好地前行。",
  "劳逸结合，事半功倍。",
  "休息不是浪费时间，而是为了走得更远。",
  "给大脑充电，才能创造更大的价值。",
  "放松也是一种生产力。",

  // 成功相关
  "成功源于日复一日的坚持。",
  "每一个番茄钟都是向目标迈进的一步。",
  "今天的你比昨天更优秀。",
  "坚持，让平凡变成不平凡。",
  "相信自己，你可以做到。",

  // 哲理相关
  "时间是最公平的资源，关键在于如何使用。",
  "专注的人，总能找到最好的方法。",
  "效率不在于快，而在于准。",
  "生活需要规划，工作需要节奏。",
  "平衡是生活的艺术。",

  // 幽默相关
  "咖啡喝完了，番茄钟开始了！",
  "大脑：我要休息！手：不，你不想！",
  "又一个番茄完成，离目标又近了一小步。",
  "专注模式已开启，世界与我无关。",
  "今天的你比昨天的你，多了一个番茄的成就。"
];

// 获取随机语录
export function getRandomQuote(): string {
  const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
  return motivationalQuotes[randomIndex];
}

// 根据时间获取合适的语录
export function getQuoteByTime(hour: number): string {
  const morningQuotes = [
    "新的一天，新的开始，加油！",
    "清晨的第一缕阳光，照亮奋斗的路。",
    "早起的鸟儿有虫吃，早起的人有番茄吃！",
    "美好的早晨，从专注开始。"
  ];

  const afternoonQuotes = [
    "午后时光，继续加油！",
    "坚持下去，胜利就在前方。",
    "每一份努力，都值得被看见。",
    "稳扎稳打，步步为营。"
  ];

  const eveningQuotes = [
    "今天也很棒，辛苦了！",
    "今天的努力，不会辜负你。",
    "回顾今天，收获满满。",
    "结束一天的忙碌，好好休息吧。"
  ];

  if (hour >= 5 && hour < 12) {
    return morningQuotes[Math.floor(Math.random() * morningQuotes.length)];
  } else if (hour >= 12 && hour < 18) {
    return afternoonQuotes[Math.floor(Math.random() * afternoonQuotes.length)];
  } else {
    return eveningQuotes[Math.floor(Math.random() * eveningQuotes.length)];
  }
}

// 完成番茄钟时的激励语
export function getPomodoroCompleteMessage(completedCount: number): string {
  if (completedCount === 1) {
    return "恭喜完成第一个番茄钟！继续保持！";
  } else if (completedCount < 5) {
    return `太棒了！已经完成了 ${completedCount} 个番茄钟！`;
  } else if (completedCount < 10) {
    return "专注达人！你的努力正在积累中...";
  } else if (completedCount < 20) {
    return "惊人！你已经成为番茄钟大师！";
  } else {
    return "不可思议！你创造了专注的奇迹！";
  }
}

// 开始番茄钟时的提示语
export function getStartMotivation(): string {
  const quotes = [
    "准备好创造价值了吗？开始专注吧！",
    "深呼吸，进入专注模式。",
    "让此刻的专注，成就未来的成功。",
    "相信自己的能力，你一定能做到！",
    "今天，你打算完成哪些目标？"
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
}