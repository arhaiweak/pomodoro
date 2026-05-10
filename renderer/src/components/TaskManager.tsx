import React, { useState } from 'react';
import { Plus, Edit, Trash2, CheckCircle, Circle, Target } from 'lucide-react';
import { usePomodoroStore } from '../store/store';
import { Task } from '../store/store';

interface TaskFormData {
  title: string;
  description: string;
  estimatedPomodoros: number;
}

const TaskManager: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskCompletion, setCurrentTask } = usePomodoroStore();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    estimatedPomodoros: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    if (editingTask) {
      updateTask(editingTask.id, {
        title: formData.title,
        description: formData.description,
        estimatedPomodoros: formData.estimatedPomodoros
      });
      setEditingTask(null);
    } else {
      addTask({
        title: formData.title,
        description: formData.description,
        estimatedPomodoros: formData.estimatedPomodoros,
        completedPomodoros: 0,
        completed: false
      });
    }

    setFormData({ title: '', description: '', estimatedPomodoros: 1 });
    setShowForm(false);
  };

  const handleEdit = (task: Task) => {
    setFormData({
      title: task.title,
      description: task.description || '',
      estimatedPomodoros: task.estimatedPomodoros
    });
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个任务吗？')) {
      deleteTask(id);
    }
  };

  const handleSetCurrent = (task: Task) => {
    setCurrentTask(task);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalPomodoros = tasks.reduce((sum, task) => sum + task.estimatedPomodoros, 0);
  const completedPomodoros = tasks.reduce((sum, task) => sum + task.completedPomodoros, 0);

  const sortTasks = (tasks: Task[]) => {
    return [...tasks].sort((a, b) => {
      // 未完成的任务排在前面
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      // 按创建时间排序
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  };

  const sortedTasks = sortTasks(tasks);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card text-center">
          <p className="text-2xl font-bold text-blue-500">{totalTasks}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">总任务</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-green-500">{completedTasks}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">已完成</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-purple-500">{totalPomodoros}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">预计番茄</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-orange-500">{completedPomodoros}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">已完成番茄</p>
        </div>
      </div>

      {/* Add Task Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">任务列表</h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingTask(null);
            setFormData({ title: '', description: '', estimatedPomodoros: 1 });
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>添加任务</span>
        </button>
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="card max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">
              {editingTask ? '编辑任务' : '添加任务'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">任务标题</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input"
                  placeholder="输入任务标题"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">任务描述</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                  placeholder="输入任务描述（可选）"
                  rows={3}
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">预计番茄数</label>
                <input
                  type="number"
                  value={formData.estimatedPomodoros}
                  onChange={(e) => setFormData({ ...formData, estimatedPomodoros: parseInt(e.target.value) || 1 })}
                  className="input w-24"
                  min="1"
                  max="20"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {editingTask ? '保存' : '添加'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task List */}
      {sortedTasks.length === 0 ? (
        <div className="card text-center py-12">
          <Target className="mx-auto w-16 h-16 text-gray-400 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">还没有任务，点击上方按钮添加第一个任务</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedTasks.map((task) => (
            <div
              key={task.id}
              className={`p-4 rounded-lg border ${
                task.completed
                  ? 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <button
                    onClick={() => toggleTaskCompletion(task.id)}
                    className="text-xl"
                  >
                    {task.completed ? (
                      <CheckCircle className="text-green-500" />
                    ) : (
                      <Circle className="text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                  <div className="flex-1">
                    <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : ''}`}>
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {task.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {task.completedPomodoros} / {task.estimatedPomodoros} 番茄
                    </p>
                    <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{
                          width: `${(task.completedPomodoros / task.estimatedPomodoros) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSetCurrent(task)}
                      className="btn-secondary text-sm"
                      disabled={task.completed}
                    >
                      选择
                    </button>
                    <button
                      onClick={() => handleEdit(task)}
                      className="btn-secondary text-sm"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="btn-danger text-sm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskManager;