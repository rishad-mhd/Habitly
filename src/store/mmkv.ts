import { createMMKV } from 'react-native-mmkv';
import { Storage } from 'redux-persist';

export const storage = createMMKV({
  id: 'habitly-storage',
});

export const reduxStorage: Storage = {
  setItem: (key, value) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: key => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: key => {
    storage.delete(key);
    return Promise.resolve();
  },
};

export const StorageKeys = {
  THEME: 'theme_mode',
  HABITS: 'habits_list',
  COMPLETIONS: 'habit_completions',
  STREAKS: 'habit_streaks',
  SETTINGS: 'app_settings',
};
