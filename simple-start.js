const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Load a simple HTML page for now
  mainWindow.loadFile('public/index.html').catch(() => {
    // If HTML file doesn't exist, load a simple HTML string
    mainWindow.loadURL(`data:text/html,<html><body>
      <h1>番茄时钟</h1>
      <p>应用正在开发中...</p>
      <p>Pomodoro Clock</p>
      <p>Application under development...</p>
    </body></html>`);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});