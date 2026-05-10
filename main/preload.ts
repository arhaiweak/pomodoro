const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (title, body) => ipcRenderer.invoke('show-notification', title, body),
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),

  // File operations (for data persistence)
  readData: (fileName) => ipcRenderer.invoke('read-data', fileName),
  writeData: (fileName, data) => ipcRenderer.invoke('write-data', fileName, data)
});