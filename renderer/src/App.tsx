import React, { useState, useEffect } from 'react';
import PomodoroTimer from './components/PomodoroTimer';
import TaskManager from './components/TaskManager';
import Statistics from './components/Statistics';
import Settings from './components/Settings';
import SmartRecommendations from './components/SmartRecommendations';
import { useStore } from './store/store';
import useShortcuts from './hooks/useShortcuts';
import VoiceAssistant from './components/VoiceAssistant';

function App() {
  const [activeTab, setActiveTab] = useState<'timer' | 'tasks' | 'stats' | 'smart' | 'settings'>('timer');
  useShortcuts();
  const { darkMode } = useStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const tabs = [
    { id: 'timer', label: '番茄钟', icon: 'Timer' },
    { id: 'tasks', label: '任务', icon: 'ListTodo' },
    { id: 'stats', label: '统计', icon: 'BarChart3' },
    { id: 'smart', label: '智能', icon: 'Lightbulb' },
    { id: 'achievements', label: '成就', icon: 'Trophy' },
    { id: 'settings', label: '设置', icon: 'Settings' }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8 relative">
          <h1 className="text-3xl font-bold text-center mb-2">番茄钟</h1>
          <p className="text-center text-gray-500">专注工作，提高效率</p>
          <ShortcutHelp />
        </header>

        {/* Voice Assistant */}
        <VoiceAssistant />

        <nav className="mb-8">
          <div className="flex justify-center space-x-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        <main>
          {activeTab === 'timer' && <PomodoroTimer />}
          {activeTab === 'tasks' && <TaskManager />}
          {activeTab === 'stats' && <Statistics />}
          {activeTab === 'smart' && <SmartRecommendations />}
          {activeTab === 'achievements' && <Achievements />}
          {activeTab === 'settings' && <Settings />}
        </main>

                {/* Listen for navigation events */}
                <div>
          <script dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('navigate-to', (e) => {
                const tab = e.detail.tab;
                if (tab === 'stats' || tab === 'settings' || tab === 'smart') {
                  setActiveTab(tab);
                }
              });

              window.addEventListener('toggle-focus-mode', () => {
                const event = new CustomEvent('toggle-focus-mode');
                window.dispatchEvent(event);
              });
            `
          }} />
        </div>
      </div>
    </div>
  );
}

export default App;