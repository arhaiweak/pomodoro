import { useEffect, useCallback } from 'react';
import { usePomodoroStore } from '../store/store';
import { SHORTCUTS } from '../utils/shortcuts';

export const useShortcuts = () => {
  const {
    isRunning,
    isPaused,
    currentTask,
    tasks,
    startSession,
    pauseSession,
    resumeSession,
    resetSession,
    setCurrentTask
  } = usePomodoroStore();

  const handleShortcut = useCallback((event: KeyboardEvent) => {
    // 避免在输入框中触发快捷键
    if ((event.target as HTMLElement).tagName === 'INPUT' ||
        (event.target as HTMLElement).tagName === 'TEXTAREA' ||
        (event.target as HTMLElement).isContentEditable) {
      return;
    }

    const shortcutKey = event.key.toLowerCase();
    const hasCtrl = event.ctrlKey || event.metaKey;
    const hasAlt = event.altKey;
    const hasShift = event.shiftKey;

    // 检查是否匹配快捷键
    const matchesShortcut = (shortcut: typeof SHORTCUTS.TOGGLE) => {
      return (
        shortcutKey === shortcut.key.toLowerCase() &&
        hasCtrl === shortcut.ctrl &&
        hasAlt === shortcut.alt &&
        hasShift === shortcut.shift
      );
    };

    // 播放/暂停
    if (matchesShortcut(SHORTCUTS.TOGGLE)) {
      event.preventDefault();
      if (isRunning) {
        if (isPaused) {
          resumeSession();
        } else {
          pauseSession();
        }
      } else if (currentTask) {
        startSession('work');
      }
    }

    // 重置
    else if (matchesShortcut(SHORTCUTS.RESET)) {
      event.preventDefault();
      resetSession();
    }

    // 专注模式
    else if (matchesShortcut(SHORTCUTS.FOCUS)) {
      event.preventDefault();
      // 触发专注模式，这里通过全局事件通知
      window.dispatchEvent(new CustomEvent('toggle-focus-mode'));
    }

    // 下一个任务
    else if (matchesShortcut(SHORTCUTS.NEXT_TASK)) {
      event.preventDefault();
      const currentIndex = tasks.findIndex(t => t.id === currentTask?.id);
      const nextIndex = (currentIndex + 1) % tasks.length;
      if (tasks[nextIndex]) {
        setCurrentTask(tasks[nextIndex]);
      }
    }

    // 上一个任务
    else if (matchesShortcut(SHORTCUTS.PREV_TASK)) {
      event.preventDefault();
      const currentIndex = tasks.findIndex(t => t.id === currentTask?.id);
      const prevIndex = currentIndex <= 0 ? tasks.length - 1 : currentIndex - 1;
      if (tasks[prevIndex]) {
        setCurrentTask(tasks[prevIndex]);
      }
    }

    // 添加任务
    else if (matchesShortcut(SHORTCUTS.ADD_TASK)) {
      event.preventDefault();
      // 触发添加任务
      window.dispatchEvent(new CustomEvent('show-task-form'));
    }

    // 统计页面
    else if (matchesShortcut(SHORTCUTS.STATS)) {
      event.preventDefault();
      // 触发切换到统计页面
      window.dispatchEvent(new CustomEvent('navigate-to', { detail: { tab: 'stats' } }));
    }

    // 设置页面
    else if (matchesShortcut(SHORTCUTS.SETTINGS)) {
      event.preventDefault();
      // 触发切换到设置页面
      window.dispatchEvent(new CustomEvent('navigate-to', { detail: { tab: 'settings' } }));
    }
  }, [
    isRunning, isPaused, currentTask, tasks,
    startSession, pauseSession, resumeSession, resetSession, setCurrentTask
  ]);

  useEffect(() => {
    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('keydown', handleShortcut);
    };
  }, [handleShortcut]);
};

export default useShortcuts;