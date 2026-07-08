// electron/main.js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#09090b', // Наш глубокий темный цвет
    autoHideMenuBar: true, // Прячем стандартное скучное меню Windows
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs') // Мост между React и Electron
    }
  });

  // Загружаем наш React (Vite работает на 5173 порту по умолчанию)
  // В релизе тут будет загрузка собранного index.html
  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  } else {
    mainWindow.loadURL('http://localhost:5173');
  }

  // Как только окно загрузилось - тихо проверяем обновы
  mainWindow.once('ready-to-show', () => {
    autoUpdater.checkForUpdatesAndNotify();
  });
}

app.whenReady().then(createWindow);

// --- ЛОГИКА АВТООБНОВЛЕНИЙ ---

// Ручной запуск проверки (получаем команду из React)
ipcMain.on('check_for_updates', () => {
  autoUpdater.checkForUpdates();
});

// Статусы, которые мы отправляем обратно в React
autoUpdater.on('checking-for-update', () => {
  mainWindow.webContents.send('update_status', 'Поиск обновлений в сети...');
});

autoUpdater.on('update-available', () => {
  mainWindow.webContents.send('update_status', 'Найдено обновление. Скачивание...');
});

autoUpdater.on('update-not-available', () => {
  mainWindow.webContents.send('update_status', 'У вас установлена последняя версия');
});

autoUpdater.on('update-downloaded', () => {
  // Когда скачалось, отправляем отдельный сигнал для показа кнопки "Перезапустить"
  mainWindow.webContents.send('update_downloaded');
});

ipcMain.on('restart_app', () => {
  autoUpdater.quitAndInstall();
});