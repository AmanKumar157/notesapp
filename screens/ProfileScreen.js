import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCurrentUser, logout, getNotes } from '../storage/asyncStorage';
import { useTheme } from '../context/ThemeContext';

const ProfileScreen = ({ navigation }) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [noteCount, setNoteCount] = useState(0);

  useEffect(() => {
    loadUser();
    loadNoteCount();
  }, []);

  const loadUser = async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
  };

  const loadNoteCount = async () => {
    const notes = await getNotes();
    setNoteCount(notes.length);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive',
        onPress: async () => {
          await logout();
          navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
        },
      },
    ]);
  };

  const s = makeStyles(theme);

  if (!user) {
    return (
      <View style={[s.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: theme.subText }}>Loading...</Text>
      </View>
    );
  }

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Profile</Text>
      </View>

      {/* Avatar card */}
      <View style={s.profileCard}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{initials}</Text>
        </View>
        <Text style={s.userName}>{user.name}</Text>
        <Text style={s.userEmail}>{user.email}</Text>
        <View style={s.statRow}>
          <View style={s.statItem}>
            <Text style={s.statNumber}>{noteCount}</Text>
            <Text style={s.statLabel}>Notes</Text>
          </View>
          <View style={s.statDivider} />
          <View style={s.statItem}>
            <Text style={s.statNumber}>
              {new Date(user.createdAt).getFullYear()}
            </Text>
            <Text style={s.statLabel}>Joined</Text>
          </View>
        </View>
      </View>

      {/* Info card */}
      <View style={s.sectionTitle}>
        <Text style={s.sectionTitleText}>Account Info</Text>
      </View>
      <View style={s.infoCard}>
        <View style={s.infoRow}>
          <View style={s.infoIconContainer}>
            <Ionicons name="person-outline" size={20} color={theme.primary} />
          </View>
          <View style={s.infoContent}>
            <Text style={s.infoLabel}>Full Name</Text>
            <Text style={s.infoValue}>{user.name}</Text>
          </View>
        </View>
        <View style={s.divider} />
        <View style={s.infoRow}>
          <View style={s.infoIconContainer}>
            <Ionicons name="mail-outline" size={20} color={theme.primary} />
          </View>
          <View style={s.infoContent}>
            <Text style={s.infoLabel}>Email</Text>
            <Text style={s.infoValue}>{user.email}</Text>
          </View>
        </View>
        <View style={s.divider} />
        <View style={s.infoRow}>
          <View style={s.infoIconContainer}>
            <Ionicons name="calendar-outline" size={20} color={theme.primary} />
          </View>
          <View style={s.infoContent}>
            <Text style={s.infoLabel}>Member Since</Text>
            <Text style={s.infoValue}>
              {new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric',
              })}
            </Text>
          </View>
        </View>
      </View>

      {/* Preferences card */}
      <View style={s.sectionTitle}>
        <Text style={s.sectionTitleText}>Preferences</Text>
      </View>
      <View style={s.infoCard}>
        <View style={s.infoRow}>
          <View style={s.infoIconContainer}>
            <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={theme.primary} />
          </View>
          <View style={s.infoContent}>
            <Text style={s.infoLabel}>Appearance</Text>
            <Text style={s.infoValue}>{isDark ? 'Dark Mode' : 'Light Mode'}</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#E5E5EA', true: theme.primary }}
            thumbColor="#fff"
          />
        </View>
      </View>

      {/* Logout */}
      <View style={s.actions}>
        <TouchableOpacity style={s.logoutButton} onPress={handleLogout} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
          <Text style={s.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const makeStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    header: {
      backgroundColor: theme.headerBg,
      paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20,
      borderBottomWidth: 1, borderBottomColor: theme.border,
    },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: theme.text },
    profileCard: {
      margin: 16, backgroundColor: theme.card,
      borderRadius: 20, padding: 28, alignItems: 'center',
      borderWidth: 1, borderColor: theme.border,
    },
    avatar: {
      width: 88, height: 88, borderRadius: 44,
      backgroundColor: theme.primary,
      justifyContent: 'center', alignItems: 'center',
      marginBottom: 14,
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35, shadowRadius: 10, elevation: 6,
    },
    avatarText: { fontSize: 34, fontWeight: 'bold', color: '#fff' },
    userName: { fontSize: 22, fontWeight: 'bold', color: theme.text, marginBottom: 4 },
    userEmail: { fontSize: 14, color: theme.subText, marginBottom: 20 },
    statRow: {
      flexDirection: 'row', alignItems: 'center',
      backgroundColor: theme.background,
      borderRadius: 14, paddingVertical: 14, paddingHorizontal: 30,
      width: '100%',
    },
    statItem: { flex: 1, alignItems: 'center' },
    statNumber: { fontSize: 22, fontWeight: 'bold', color: theme.primary },
    statLabel: { fontSize: 12, color: theme.subText, marginTop: 2 },
    statDivider: { width: 1, height: 36, backgroundColor: theme.border },
    sectionTitle: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4 },
    sectionTitleText: { fontSize: 12, fontWeight: '700', color: theme.subText, textTransform: 'uppercase', letterSpacing: 0.8 },
    infoCard: {
      marginHorizontal: 16, marginBottom: 16,
      backgroundColor: theme.card,
      borderRadius: 16, padding: 6,
      borderWidth: 1, borderColor: theme.border,
    },
    infoRow: {
      flexDirection: 'row', alignItems: 'center',
      paddingVertical: 10, paddingHorizontal: 10,
    },
    infoIconContainer: {
      width: 36, height: 36, borderRadius: 10,
      backgroundColor: theme.iconBg,
      justifyContent: 'center', alignItems: 'center', marginRight: 14,
    },
    infoContent: { flex: 1 },
    infoLabel: { fontSize: 11, color: theme.placeholder, marginBottom: 2, fontWeight: '500' },
    infoValue: { fontSize: 15, color: theme.text, fontWeight: '500' },
    divider: { height: 1, backgroundColor: theme.divider, marginHorizontal: 10 },
    actions: { paddingHorizontal: 16, paddingBottom: 40, paddingTop: 8 },
    logoutButton: {
      flexDirection: 'row', backgroundColor: theme.danger,
      borderRadius: 14, padding: 16,
      alignItems: 'center', justifyContent: 'center',
      shadowColor: theme.danger, shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
    },
    logoutButtonText: { color: '#fff', fontSize: 16, fontWeight: '700', marginLeft: 8 },
  });

export default ProfileScreen;
