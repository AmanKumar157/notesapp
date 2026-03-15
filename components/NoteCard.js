import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const ACCENT_COLORS = ['#007AFF', '#34C759', '#FF9500', '#AF52DE', '#FF2D55', '#5AC8FA'];

const NoteCard = ({ note, onDelete }) => {
  const { theme } = useTheme();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const accent = ACCENT_COLORS[parseInt(note.id, 10) % ACCENT_COLORS.length];
  const s = makeStyles(theme);

  return (
    <View style={[s.card, { borderLeftColor: accent }]}>
      <View style={s.cardHeader}>
        <View style={s.titleRow}>
          <View style={[s.accentDot, { backgroundColor: accent }]} />
          <Text style={s.title} numberOfLines={1}>{note.title}</Text>
        </View>
        <TouchableOpacity style={s.deleteButton} onPress={() => onDelete(note.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="trash-outline" size={18} color={theme.danger} />
        </TouchableOpacity>
      </View>

      <Text style={s.content} numberOfLines={2}>{note.content}</Text>

      <View style={s.footer}>
        <View style={s.dateContainer}>
          <Ionicons name="time-outline" size={13} color={theme.placeholder} />
          <Text style={s.date}>{formatDate(note.createdAt)}</Text>
        </View>
        <View style={[s.tag, { backgroundColor: accent + '22' }]}>
          <Text style={[s.tagText, { color: accent }]}>Note</Text>
        </View>
      </View>
    </View>
  );
};

const makeStyles = (theme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderWidth: 1,
      borderColor: theme.border,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: theme.dark ? 0.3 : 0.07,
      shadowRadius: 8,
      elevation: 3,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    titleRow: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 8 },
    accentDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
    title: { fontSize: 16, fontWeight: '700', color: theme.text, flex: 1 },
    deleteButton: {
      padding: 6, borderRadius: 8,
      backgroundColor: theme.dangerBg,
    },
    content: {
      fontSize: 14, color: theme.subText,
      lineHeight: 20, marginBottom: 12, marginLeft: 16,
    },
    footer: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    },
    dateContainer: { flexDirection: 'row', alignItems: 'center' },
    date: { fontSize: 12, color: theme.placeholder, marginLeft: 4 },
    tag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    tagText: { fontSize: 11, fontWeight: '600' },
  });

export default NoteCard;
