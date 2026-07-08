// src/hooks/useElectron.ts
import { useState, useEffect } from 'react';

export const useElectron = () => {
  const [updateStatus, setUpdateStatus] = useState<string | null>(null);
  const [isUpdateReady, setIsUpdateReady] = useState(false);
  const [appVersion, setAppVersion] = useState('1.0.0-alpha');

  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.appVersion().then((v: string) => setAppVersion(v));

      // Слушаем любые текстовые статусы
      window.electronAPI.onUpdateStatus((msg: string) => {
        setUpdateStatus(msg);
        
        // Если обновы нет, прячем плашку через 3 секунды
        if (msg.includes('последняя версия')) {
          setTimeout(() => setUpdateStatus(null), 3000);
        }
      });

      // Слушаем готовность к установке
      window.electronAPI.onUpdateDownloaded(() => {
        setUpdateStatus('Обновление скачано и готово к установке.');
        setIsUpdateReady(true);
      });
    }
  }, []);

  const checkForUpdates = () => {
    if (window.electronAPI) window.electronAPI.checkForUpdates();
  };

  const restartApp = () => {
    if (window.electronAPI) window.electronAPI.restartApp();
  };

  return { appVersion, updateStatus, isUpdateReady, checkForUpdates, restartApp };
};