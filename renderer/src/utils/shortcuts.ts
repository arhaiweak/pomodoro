// 快捷键配置
export const SHORTCUTS = {
  // 播放/暂停
  TOGGLE: { key: 'Space', ctrl: false, alt: false, shift: false },
  // 重置
  RESET: { key: 'R', ctrl: false, alt: false, shift: true },
  // 聚焦模式
  FOCUS: { key: 'F', ctrl: false, alt: false, shift: true },
  // 下一个任务
  NEXT_TASK: { key: 'N', ctrl: false, alt: false, shift: false },
  // 上一个任务
  PREV_TASK: { key: 'P', ctrl: false, alt: false, shift: false },
  // 添加任务
  ADD_TASK: { key: 'A', ctrl: false, alt: false, shift: false },
  // 统计页面
  STATS: { key: 'S', ctrl: false, alt: false, shift: false },
  // 设置页面
  SETTINGS: { key: 'E', ctrl: false, alt: false, shift: false }
} as const;

// 快捷键描述
export const SHORTCUT_LABELS = {
  [JSON.stringify(SHORTCUTS.TOGGLE)]: '播放/暂停',
  [JSON.stringify(SHORTCUTS.RESET)]: '重置',
  [JSON.stringify(SHORTCUTS.FOCUS)]: '专注模式',
  [JSON.stringify(SHORTCUTS.NEXT_TASK)]: '下一个任务',
  [JSON.stringify(SHORTCUTS.PREV_TASK)]: '上一个任务',
  [JSON.stringify(SHORTCUTS.ADD_TASK)]: '添加任务',
  [JSON.stringify(SHORTCUTS.STATS)]: '统计',
  [JSON.stringify(SHORTCUTS.SETTINGS)]: '设置'
} as const;

// 格式化快捷键显示
export function formatShortcut(shortcut: typeof SHORTCUTS[keyof typeof SHORTCUTS]): string {
  const parts: string[] = [];

  if (shortcut.ctrl) parts.push('Ctrl');
  if (shortcut.alt) parts.push('Alt');
  if (shortcut.shift) parts.push('Shift');

  parts.push(shortcut.key.toUpperCase());

  return parts.join(' + ');
}