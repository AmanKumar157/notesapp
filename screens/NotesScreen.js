import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getNotes, deleteNote } from '../storage/asyncStorage';
import NoteCard from '../components/NoteCard';
import { useTheme } from '../context/ThemeContext';
import { Alert } from 'react-native';

const NotesScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [notes, setNotes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => { loadNotes(); });
    return unsubscribe;
  }, [navigation]);

  const loadNotes = async () => {
    const allNotes = await getNotes();
    setNotes(allNotes.reverse());
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  };

  const handleDelete = (noteId) => {
    Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          const result = await deleteNote(noteId);
          if (result.success) loadNotes();
          else Alert.alert('Error', 'Failed to delete note');
        },
      },
    ]);
  };

  const s = makeStyles(theme);

  const renderEmptyComponent = () => (
    <View style={s.emptyContainer}>
      <View style={s.emptyIconBg}>
        <Ionicons name="document-text-outline" size={52} color={theme.primary} />
      </View>
      <Text style={s.emptyText}>No notes yet</Text>
      <Text style={s.emptySubtext}>Tap the Create tab to write your first note</Text>
    </View>
  );

  return (
    <View style={s.container}>
      <View style={s.header}>
        <View>
          <Text style={s.headerTitle}>My Notes</Text>
          <Text style={s.headerSubtitle}>
            {notes.length === 0 ? 'No notes' : `${notes.length} note${notes.length !== 1 ? 's' : ''}`}
          </Text>
        </View>
        <View style={s.headerIcon}>
          <Ionicons name="bulb-outline" size={24} color={theme.primary} />
        </View>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} onDelete={handleDelete} />
        )}
        contentContainerStyle={notes.length === 0 ? s.emptyList : s.list}
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
            colors={[theme.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const makeStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: theme.headerBg,
      paddingHorizontal: 24,
      paddingTop: 60,
      paddingBottom: 20,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: theme.text },
    headerSubtitle: { fontSize: 13, color: theme.subText, marginTop: 2 },
    headerIcon: {
      width: 44, height: 44, borderRadius: 14,
      backgroundColor: theme.iconBg,
      justifyContent: 'center', alignItems: 'center',
    },
    list: { padding: 16, paddingBottom: 30 },
    emptyList: { flexGrow: 1 },
    emptyContainer: {
      flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 80,
    },
    emptyIconBg: {
      width: 100, height: 100, borderRadius: 30,
      backgroundColor: theme.iconBg,
      justifyContent: 'center', alignItems: 'center',
      marginBottom: 20,
    },
    emptyText: { fontSize: 20, fontWeight: '700', color: theme.text, marginBottom: 8 },
    emptySubtext: { fontSize: 14, color: theme.subText, textAlign: 'center', paddingHorizontal: 40 },
  });

export default NotesScreen;
