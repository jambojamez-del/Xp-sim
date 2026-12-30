const { app, BrowserWindow, globalShortcut } = require('electron');
const path = require('node:path');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    fullscreen: true,
    frame: false,
    title: 'Microsoft Windows XP Simulator',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  globalShortcut.register('F11', () => win.setFullScreen(!win.isFullScreen()));
});
