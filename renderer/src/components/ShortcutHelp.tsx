import React, { useState, useEffect } from 'react';
import { Keyboard, HelpCircle, X } from 'lucide-react';
import { SHORTCUTS, formatShortcut } from '../utils/shortcuts';

const ShortcutHelp: React.FC = () => {
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    // 监听显示帮助的快捷键
    const handleShowHelp = (e: KeyboardEvent) => {
      if (e.key === 'F1' || (e.key === '?' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        setShowHelp(!showHelp);
      }
    };

    window.addEventListener('keydown', handleShowHelp);
    return () => window.removeEventListener('keydown', handleShowHelp);
  }, [showHelp]);

  const shortcuts = [
    { shortcut: SHORTCUTS.TOGGLE, action: '播放/暂停计时器' },
    { shortcut: SHORTCUTS.RESET, action: '重置计时器' },
    { shortcut: SHORTCUTS.FOCUS, action: '进入专注模式' },
    { shortcut: SHORTCUTS.NEXT_TASK, action: '切换到下一个任务' },
    { shortcut: SHORTCUTS.PREV_TASK, action: '切换到上一个任务' },
    { shortcut: SHORTCUTS.ADD_TASK, action: '添加新任务' },
    { shortcut: SHORTCUTS.STATS, action: '查看统计' },
    { shortcut: SHORTCUTS.SETTINGS, action: '打开设置' }
  ];

  if (!showHelp) {
    return (
      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-4 right-4 bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full shadow-lg transition-colors z-40"
        title="快捷键帮助 (F1)"
      >
        <HelpCircle size={20} />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <Keyboard className="mr-2" />
            快捷键说明
          </h2>
          <button
            onClick={() => setShowHelp(false)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {shortcuts.map(({ shortcut, action }, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-700 dark:text-gray-300">{action}</span>
              <kbd className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded text-sm font-mono">
                {formatShortcut(shortcut)}
              </kbd>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            提示：在输入框中不会触发快捷键。按 <kbd className="px-1 bg-gray-100 dark:bg-gray-700 rounded">F1</kbd> 或 <kbd className="px-1 bg-gray-100 dark:bg-gray-700 rounded">Ctrl + ?</kbd> 显示此帮助。
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShortcutHelp;