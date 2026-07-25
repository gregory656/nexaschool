import * as SecureStore from 'expo-secure-store';

const memory = new Map<string, string>();

export const secureStorage = {
  async getItem(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return memory.get(key) ?? null;
    }
  },
  async setItem(key: string, value: string) {
    memory.set(key, value);
    try {
      await SecureStore.setItemAsync(key, value);
    } catch {
      // SecureStore is unavailable on some web/dev targets; memory keeps the app usable.
    }
  },
  async removeItem(key: string) {
    memory.delete(key);
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      // Ignore platform storage gaps.
    }
  },
};
