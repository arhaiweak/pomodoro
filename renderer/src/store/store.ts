import { create } from 'zustand';

interface Task {
  id: string;
  title: string;
  description?: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  completed: boolean;
  createdAt: Date;
}

interface PomodoroSession {
  id: string;
  taskId?: string;
  type: 'work' | 'shortBreak' | 'longBreak';
  duration: number;
  startTime: Date;
  endTime?: Date;
  completed: boolean;
}

interface Settings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  notifications: boolean;
  sound: boolean;
  darkMode: boolean;
}

interface PomodoroStore {
  // State
  currentTask: Task | null;
  tasks: Task[];
  sessions: PomodoroSession[];
  settings: Settings;
  isRunning: boolean;
  isPaused: boolean;
  currentSession: {
    type: 'work' | 'shortBreak' | 'longBreak';
    timeLeft: number;
    startTime: Date;
    duration: number;
  } | null;
  completedSessions: number;

  // Actions
  setCurrentTask: (task: Task | null) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskCompletion: (id: string) => void;

  startSession: (type: 'work' | 'shortBreak' | 'longBreak') => void;
  pauseSession: () => void;
  resumeSession: () => void;
  resetSession: () => void;
  completeSession: () => void;

  updateSettings: (settings: Partial<Settings>) => void;
  loadSampleData: () => void;
}

const defaultSettings: Settings = {
  workDuration: 25 * 60, // 25 minutes in seconds
  shortBreakDuration: 5 * 60,
  longBreakDuration: 15 * 60,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  notifications: true,
  sound: true,
  darkMode: false
};

export const usePomodoroStore = create<PomodoroStore>((set, get) => {
  // Load initial state from localStorage
  const savedData = typeof window !== 'undefined' ? localStorage.getItem('pomodoro-storage') : null;
  const initialState = savedData ? JSON.parse(savedData) : null;

  const getInitialState = () => {
    if (initialState) {
      // Convert date strings back to Date objects
      const tasks = initialState.tasks?.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      })) || [];

      const sessions = initialState.sessions?.map((session: any) => ({
        ...session,
        startTime: new Date(session.startTime),
        endTime: session.endTime ? new Date(session.endTime) : undefined
      })) || [];

      return {
        currentTask: null,
        tasks,
        sessions,
        settings: { ...defaultSettings, ...initialState.settings },
        isRunning: false,
        isPaused: false,
        currentSession: null,
        completedSessions: initialState.completedSessions || 0
      };
    }

    return {
      currentTask: null,
      tasks: [],
      sessions: [],
      settings: defaultSettings,
      isRunning: false,
      isPaused: false,
      currentSession: null,
      completedSessions: 0
    };
  };

  const currentState = getInitialState();

  return {
    ...currentState,

    // Actions
    setCurrentTask: (task) => set({ currentTask: task }),

    addTask: (task) =>
      set((state) => {
        const newTask = {
          ...task,
          id: Date.now().toString(),
          createdAt: new Date()
        };
        const newState = {
          ...state,
          tasks: [...state.tasks, newTask]
        };
        saveToStorage(newState);
        return newState;
      }),

    updateTask: (id, updates) =>
      set((state) => {
        const newState = {
          ...state,
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          )
        };
        saveToStorage(newState);
        return newState;
      }),

    deleteTask: (id) =>
      set((state) => {
        const newState = {
          ...state,
          tasks: state.tasks.filter((task) => task.id !== id),
          currentTask: state.currentTask?.id === id ? null : state.currentTask
        };
        saveToStorage(newState);
        return newState;
      }),

    toggleTaskCompletion: (id) =>
      set((state) => {
        const newState = {
          ...state,
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  completed: !task.completed,
                  completedPomodoros: !task.completed
                    ? task.completedPomodoros + 1
                    : task.completedPomodoros
                }
              : task
          )
        };
        saveToStorage(newState);
        return newState;
      }),

    startSession: (type) => {
      const settings = get().settings;
      const duration = type === 'work'
        ? settings.workDuration
        : type === 'shortBreak'
        ? settings.shortBreakDuration
        : settings.longBreakDuration;

      const session = {
        type,
        timeLeft: duration,
        startTime: new Date(),
        duration
      };

      set({
        isRunning: true,
        isPaused: false,
        currentSession: session
      });

      // Start countdown
      get().countdown(duration, type);
    },

    pauseSession: () => set({ isPaused: true, isRunning: false }),
    resumeSession: () => {
      const session = get().currentSession;
      if (session && !get().isPaused) return;

      set({
        isPaused: false,
        isRunning: true
      });

      get().countdown(session?.timeLeft || 0, session?.type || 'work');
    },
    resetSession: () => set({
      isRunning: false,
      isPaused: false,
      currentSession: null
    }),

    completeSession: () => {
      const session = get().currentSession;
      if (!session) return;

      const completedSession: PomodoroSession = {
        id: Date.now().toString(),
        taskId: get().currentTask?.id,
        type: session.type,
        duration: session.duration - session.timeLeft,
        startTime: session.startTime,
        endTime: new Date(),
        completed: true
      };

      const newState = {
        ...get(),
        sessions: [...get().sessions, completedSession],
        currentSession: null,
        isRunning: false,
        isPaused: false,
        completedSessions: get().completedSessions + 1
      };

      saveToStorage(newState);
      set(newState);

      // Notify user
      if (get().settings.notifications) {
        window.electronAPI?.showNotification(
          session.type === 'work' ? '工作结束！' : '休息结束！',
          session.type === 'work' ? '该休息一下了' : '继续工作吧'
        );
      }
    },

    updateSettings: (newSettings) =>
      set((state) => {
        const newState = {
          ...state,
          settings: { ...state.settings, ...newSettings }
        };
        saveToStorage(newState);
        return newState;
      }),

    loadSampleData: () => {
      const sampleTasks: Task[] = [
        {
          id: '1',
          title: '完成项目文档',
          description: '编写技术文档和用户手册',
          estimatedPomodoros: 4,
          completedPomodoros: 2,
          completed: false,
          createdAt: new Date()
        },
        {
          id: '2',
          title: '代码审查',
          description: '审查团队成员的代码',
          estimatedPomodoros: 2,
          completedPomodoros: 0,
          completed: false,
          createdAt: new Date()
        }
      ];

      const newState = {
        ...get(),
        tasks: sampleTasks
      };
      saveToStorage(newState);
      set(newState);
    },

    // Helper method for countdown
    countdown: (duration: number, type: 'work' | 'shortBreak' | 'longBreak') => {
      const startTime = Date.now();
      let remaining = duration;

      const update = () => {
        if (!get().isRunning || get().isPaused) return;

        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        remaining = duration - elapsed;

        if (remaining <= 0) {
          get().completeSession();
          return;
        }

        set((state) => ({
          currentSession: state.currentSession
            ? { ...state.currentSession, timeLeft: remaining }
            : null
        }));

        setTimeout(update, 1000);
      };

      update();
    }
  };
});

// Helper function to save state to localStorage
function saveToStorage(state: any) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('pomodoro-storage', JSON.stringify({
      tasks: state.tasks,
      sessions: state.sessions,
      settings: state.settings,
      completedSessions: state.completedSessions
    }));
  }
}