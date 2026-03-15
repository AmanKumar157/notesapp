import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@users';
const NOTES_KEY = '@notes';
const CURRENT_USER_KEY = '@current_user';

// User Authentication Functions
export const saveUser = async (user) => {
  try {
    const existingUsers = await getUsers();
    const updatedUsers = [...existingUsers, user];
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    return { success: true };
  } catch (error) {
    console.error('Error saving user:', error);
    return { success: false, error };
  }
};

export const getUsers = async () => {
  try {
    const users = await AsyncStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const validateUser = async (email, password) => {
  try {
    const users = await getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    return user || null;
  } catch (error) {
    console.error('Error validating user:', error);
    return null;
  }
};

export const setCurrentUser = async (user) => {
  try {
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true };
  } catch (error) {
    console.error('Error setting current user:', error);
    return { success: false, error };
  }
};

export const getCurrentUser = async () => {
  try {
    const user = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const logout = async () => {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    return { success: true };
  } catch (error) {
    console.error('Error logging out:', error);
    return { success: false, error };
  }
};

// Notes Functions
export const saveNote = async (note) => {
  try {
    const existingNotes = await getNotes();
    const newNote = {
      id: Date.now().toString(),
      ...note,
      createdAt: new Date().toISOString(),
    };
    const updatedNotes = [...existingNotes, newNote];
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(updatedNotes));
    return { success: true, note: newNote };
  } catch (error) {
    console.error('Error saving note:', error);
    return { success: false, error };
  }
};

export const getNotes = async () => {
  try {
    const notes = await AsyncStorage.getItem(NOTES_KEY);
    return notes ? JSON.parse(notes) : [];
  } catch (error) {
    console.error('Error getting notes:', error);
    return [];
  }
};

export const deleteNote = async (noteId) => {
  try {
    const existingNotes = await getNotes();
    const updatedNotes = existingNotes.filter(note => note.id !== noteId);
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(updatedNotes));
    return { success: true };
  } catch (error) {
    console.error('Error deleting note:', error);
    return { success: false, error };
  }
};

export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return { success: true };
  } catch (error) {
    console.error('Error clearing data:', error);
    return { success: false, error };
  }
};
