import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { saveNote } from '../storage/asyncStorage';
import { useTheme } from '../context/ThemeContext';

const CreateNoteScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Missing Fields', 'Please fill in both title and content');
      return;
    }
    setLoading(true);
    const result = await saveNote({ title: title.trim(), content: content.trim() });
    setLoading(false);
    if (result.success) {
      setTitle('');
      setContent('');
      navigation.navigate('Notes');
    } else {
      Alert.alert('Error', 'Failed to save note');
    }
  };

  const s = makeStyles(theme);
  const charCount = content.length;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={s.container}
    >
      <ScrollView contentContainerStyle={s.scrollContainer} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={s.header}>
          <View>
            <Text style={s.headerTitle}>Create Note</Text>
            <Text style={s.headerSubtitle}>Write something inspiring</Text>
          </View>
          <View style={s.headerIcon}>
            <Ionicons name="create-outline" size={24} color={theme.primary} />
          </View>
        </View>

        <View style={s.content}>
          <View style={s.inputGroup}>
            <Text style={s.label}>Title</Text>
            <TextInput
              style={s.titleInput}
              placeholder="Note title..."
              value={title}
              onChangeText={setTitle}
              placeholderTextColor={theme.placeholder}
              maxLength={100}
            />
          </View>

          <View style={s.inputGroup}>
            <View style={s.labelRow}>
              <Text style={s.label}>Content</Text>
              <Text style={s.charCount}>{charCount} chars</Text>
            </View>
            <TextInput
              style={s.contentInput}
              placeholder="Start writing your note here..."
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
              placeholderTextColor={theme.placeholder}
            />
          </View>

          <TouchableOpacity
            style={[s.saveButton, loading && s.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Ionicons name="checkmark-circle-outline" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={s.saveButtonText}>{loading ? 'Saving...' : 'Save Note'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={s.clearButton}
            onPress={() => { setTitle(''); setContent(''); }}
            activeOpacity={0.7}
          >
            <Text style={s.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const makeStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    scrollContainer: { flexGrow: 1 },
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
    content: { padding: 20 },
    inputGroup: { marginBottom: 20 },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    label: { fontSize: 14, fontWeight: '600', color: theme.subText, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
    charCount: { fontSize: 12, color: theme.placeholder },
    titleInput: {
      backgroundColor: theme.inputBg,
      borderRadius: 14,
      padding: 15,
      fontSize: 16,
      color: theme.text,
      borderWidth: 1,
      borderColor: theme.border,
    },
    contentInput: {
      backgroundColor: theme.inputBg,
      borderRadius: 14,
      padding: 15,
      fontSize: 15,
      color: theme.text,
      minHeight: 220,
      lineHeight: 22,
      borderWidth: 1,
      borderColor: theme.border,
    },
    saveButton: {
      flexDirection: 'row',
      backgroundColor: theme.primary, borderRadius: 14,
      padding: 16, alignItems: 'center', justifyContent: 'center',
      marginTop: 6,
      shadowColor: theme.primary, shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35, shadowRadius: 10, elevation: 6,
    },
    saveButtonDisabled: { opacity: 0.7 },
    saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    clearButton: {
      borderRadius: 14, padding: 14,
      alignItems: 'center', marginTop: 12,
    },
    clearButtonText: { color: theme.subText, fontSize: 15, fontWeight: '500' },
  });

export default CreateNoteScreen;
