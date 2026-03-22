export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered with scope:', registration.scope);
      return registration;
    } catch (err) {
      console.error('Service Worker registration failed:', err);
    }
  }
};

export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    let permission = Notification.permission;
    if (permission !== 'granted' && permission !== 'denied') {
      permission = await Notification.requestPermission();
    }
    return permission;
  }
  return 'denied';
};

export const showLocalNotification = async (title: string, body: string) => {
  if ('serviceWorker' in navigator && Notification.permission === 'granted') {
    const registration = await navigator.serviceWorker.ready;
    registration.showNotification(title, {
      body,
      icon: '/vite.svg',
      vibrate: [200, 100, 200]
    } as any);
  } else if ('Notification' in window && Notification.permission === 'default') {
    const perm = await requestNotificationPermission();
    if (perm === 'granted') {
      showLocalNotification(title, body);
    }
  }
};
