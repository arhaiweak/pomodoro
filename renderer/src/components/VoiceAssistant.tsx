import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Play, Pause, RotateCcw, Target, Settings, Info, X } from 'lucide-react';
import { usePomodoroStore } from '../store/store';

interface VoiceCommand {
  command: string;
  action: () => void;
  description: string;
}

const VoiceAssistant: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [lastCommand, setLastCommand] = useState<string>('');
  const [showHelp, setShowHelp] = useState(false);
  const recognitionRef = useRef<any>(null);
  const {
    isRunning,
    isPaused,
    currentTask,
    startSession,
    pauseSession,
    resumeSession,
    resetSession
  } = usePomodoroStore();

  // 语音命令列表
  const voiceCommands: VoiceCommand[] = [
    {
      command: '开始',
      action: () => {
        if (currentTask) {
          startSession('work');
        }
      },
      description: '开始番茄钟'
    },
    {
      command: '暂停',
      action: () => {
        if (isRunning && !isPaused) {
          pauseSession();
        }
      },
      description: '暂停计时'
    },
    {
      command: '继续',
      action: () => {
        if (isRunning && isPaused) {
          resumeSession();
        }
      },
      description: '继续计时'
    },
    {
      command: '重置',
      action: () => {
        resetSession();
      },
      description: '重置计时器'
    },
    {
      command: '休息',
      action: () => {
        if (isRunning) {
          pauseSession();
        }
      },
      description: '开始休息'
    },
    {
      command: '下一个任务',
      action: () => {
        // 这里可以切换到下一个任务
        console.log('切换到下一个任务');
      },
      description: '切换到下一个任务'
    },
    {
      command: '添加任务',
      action: () => {
        // 触发添加任务
        window.dispatchEvent(new CustomEvent('show-task-form'));
      },
      description: '添加新任务'
    }
  ];

  useEffect(() => {
    // 检查浏览器是否支持语音识别
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'zh-CN';
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const command = event.results[0][0].transcript;
        handleVoiceCommand(command);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('语音识别错误:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    } else {
      setIsSupported(false);
    }
  }, []);

  const handleVoiceCommand = (command: string) => {
    setLastCommand(command);

    // 匹配命令
    const matchedCommand = voiceCommands.find(cmd =>
      command.includes(cmd.command) || cmd.command.includes(command)
    );

    if (matchedCommand) {
      matchedCommand.action();
      console.log(`执行命令: ${matchedCommand.description}`);
    } else {
      console.log('未匹配的命令:', command);
    }
  };

  const startListening = () => {
    if (!recognitionRef.current) return;

    setIsListening(true);
    setLastCommand('');
    recognitionRef.current.start();
  };

  const stopListening = () => {
    if (!recognitionRef.current) return;

    setIsListening(false);
    recognitionRef.current.stop();
  };

  if (!isSupported) {
    return (
      <div className="fixed bottom-4 right-4 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700 rounded-lg p-4 max-w-sm">
        <div className="flex items-center space-x-2">
          <Info className="text-red-500" size={20} />
          <span className="text-red-700 dark:text-red-300">
            当前浏览器不支持语音识别功能
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* 主按钮 */}
      <button
        onClick={isListening ? stopListening : startListening}
        className={`w-16 h-16 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          isListening
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-blue-500 hover:bg-blue-600'
        } text-white`}
        title={isListening ? '停止语音识别' : '语音助手'}
      >
        {isListening ? (
          <MicOff size={24} />
        ) : (
          <Mic size={24} />
        )}
      </button>

      {/* 语音状态提示 */}
      {isListening && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-1 rounded text-sm whitespace-nowrap">
          正在聆听...
        </div>
      )}

      {/* 最后识别的命令 */}
      {lastCommand && (
        <div className="absolute -top-24 left-1/2 transform -translate-x-1/2 bg-gray-700 text-white px-3 py-2 rounded text-sm whitespace-nowrap max-w-xs">
          <div className="text-xs opacity-75">识别到:</div>
          <div>{lastCommand}</div>
        </div>
      )}

      {/* 帮助弹窗 */}
      {showHelp && (
        <div className="absolute bottom-20 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 max-w-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">语音命令</h3>
            <button
              onClick={() => setShowHelp(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={16} />
            </button>
          </div>
          <div className="space-y-2 text-sm">
            {voiceCommands.map((cmd, index) => (
              <div key={index} className="flex items-start space-x-2">
                <span className="text-blue-500 font-medium">{cmd.command}</span>
                <span className="text-gray-600 dark:text-gray-400">{cmd.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 帮助按钮 */}
      <button
        onClick={() => setShowHelp(!showHelp)}
        className="absolute -bottom-12 right-0 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 p-2 rounded transition-colors"
        title="查看语音命令"
      >
        <Info size={16} />
      </button>
    </div>
  );
};

export default VoiceAssistant;