import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@theme_preference';

export const lightTheme = {
  dark: false,
  background: '#F2F2F7',
  card: '#FFFFFF',
  cardAlt: '#F8F8FA',
  text: '#1C1C1E',
  subText: '#6C6C70',
  placeholder: '#AEAEB2',
  border: '#E5E5EA',
  primary: '#007AFF',
  primaryShadow: '#007AFF',
  inputBg: '#FFFFFF',
  headerBg: '#FFFFFF',
  iconBg: '#E8F4FF',
  tabBarBg: '#FFFFFF',
  danger: '#FF3B30',
  dangerBg: '#FFE8E6',
  divider: '#F0F0F0',
  avatarGradient: '#007AFF',
  statusBar: 'dark',
};

export const darkTheme = {
  dark: true,
  background: '#000000',
  card: '#1C1C1E',
  cardAlt: '#2C2C2E',
  text: '#FFFFFF',
  subText: '#AEAEB2',
  placeholder: '#636366',
  border: '#3A3A3C',
  primary: '#0A84FF',
  primaryShadow: '#0A84FF',
  inputBg: '#2C2C2E',
  headerBg: '#1C1C1E',
  iconBg: '#0A2744',
  tabBarBg: '#1C1C1E',
  danger: '#FF453A',
  dangerBg: '#3D1210',
  divider: '#3A3A3C',
  avatarGradient: '#0A84FF',
  statusBar: 'light',
};

const ThemeContext = createContext({
  theme: lightTheme,
  isDark: false,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const saved = await AsyncStorage.getItem(THEME_KEY);
      if (saved !== null) {
        setIsDark(saved === 'dark');
      } else {
        setIsDark(systemColorScheme === 'dark');
      }
    } catch (_) {}
  };

  const toggleTheme = async () => {
    const next = !isDark;
    setIsDark(next);
    try {
      await AsyncStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    } catch (_) {}
  };

  return (
    <ThemeContext.Provider value={{ theme: isDark ? darkTheme : lightTheme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
