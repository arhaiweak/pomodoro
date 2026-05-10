import React, { useState } from 'react';
import { Settings, Save, RotateCcw, Bell, Volume2, Moon } from 'lucide-react';
import { usePomodoroStore } from '../store/store';

const Settings: React.FC = () => {
  const { settings, updateSettings, loadSampleData } = usePomodoroStore();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(localSettings);
  };

  const handleReset = () => {
    const defaultSettings = {
      workDuration: 25 * 60,
      shortBreakDuration: 5 * 60,
      longBreakDuration: 15 * 60,
      autoStartBreaks: false,
      autoStartPomodoros: false,
      notifications: true,
      sound: true,
      darkMode: false
    };
    setLocalSettings(defaultSettings);
    updateSettings(defaultSettings);
  };

  const handleInputChange = (key: keyof typeof settings, value: any) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const formatTime = (seconds: number) => {
    return `${Math.floor(seconds / 60)} 分钟`;
  };

  const parseTime = (timeString: string) => {
    const minutes = parseInt(timeString);
    return minutes * 60;
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-8">
        {/* Timer Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Settings className="mr-2" />
            计时器设置
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">工作时间</label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={Math.floor(localSettings.workDuration / 60)}
                  onChange={(e) => handleInputChange('workDuration', parseTime(e.target.value))}
                  className="input w-24"
                />
                <span>分钟</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">短休息时间</label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={Math.floor(localSettings.shortBreakDuration / 60)}
                  onChange={(e) => handleInputChange('shortBreakDuration', parseTime(e.target.value))}
                  className="input w-24"
                />
                <span>分钟</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">长休息时间</label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={Math.floor(localSettings.longBreakDuration / 60)}
                  onChange={(e) => handleInputChange('longBreakDuration', parseTime(e.target.value))}
                  className="input w-24"
                />
                <span>分钟</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.autoStartBreaks}
                  onChange={(e) => handleInputChange('autoStartBreaks', e.target.checked)}
                  className="checkbox"
                />
                <span className="text-sm font-medium">工作结束后自动开始休息</span>
              </label>
            </div>

            <div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.autoStartPomodoros}
                  onChange={(e) => handleInputChange('autoStartPomodoros', e.target.checked)}
                  className="checkbox"
                />
                <span className="text-sm font-medium">休息结束后自动开始工作</span>
              </label>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Bell className="mr-2" />
            通知设置
          </h2>
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.notifications}
                  onChange={(e) => handleInputChange('notifications', e.target.checked)}
                  className="checkbox"
                />
                <span className="text-sm font-medium">启用桌面通知</span>
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                时间结束时显示系统通知
              </p>
            </div>

            <div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.sound}
                  onChange={(e) => handleInputChange('sound', e.target.checked)}
                  className="checkbox"
                />
                <span className="text-sm font-medium">启用声音提醒</span>
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                时间结束时播放提示音
              </p>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Moon className="mr-2" />
            外观设置
          </h2>
          <div className="space-y-4">
            <div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.darkMode}
                  onChange={(e) => handleInputChange('darkMode', e.target.checked)}
                  className="checkbox"
                />
                <span className="text-sm font-medium">深色模式</span>
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                启用深色主题以减少眼部疲劳
              </p>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">数据管理</h2>
          <div className="space-y-4">
            <button
              onClick={loadSampleData}
              className="btn-secondary w-full"
            >
              加载示例数据
            </button>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                提示：所有数据都保存在本地，您的隐私安全有保障
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={handleReset}
            className="btn-secondary flex items-center space-x-2"
          >
            <RotateCcw size={16} />
            <span>重置设置</span>
          </button>
          <button
            onClick={handleSave}
            className="btn-primary flex items-center space-x-2"
          >
            <Save size={16} />
            <span>保存设置</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;