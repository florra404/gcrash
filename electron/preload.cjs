const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  appVersion: () => ipcRenderer.invoke('get-app-version'),
  
  // Новые функции для ручной проверки
  checkForUpdates: () => ipcRenderer.send('check_for_updates'),
  onUpdateStatus: (callback) => ipcRenderer.on('update_status', (_event, msg) => callback(msg)),
  
  onUpdateDownloaded: (callback) => ipcRenderer.on('update_downloaded', callback),
  restartApp: () => ipcRenderer.send('restart_app'),
});