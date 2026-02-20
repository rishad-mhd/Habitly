import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Trash2 } from 'lucide-react-native';
import { useHabits } from '../hooks/useHabits';
import { useTheme } from '../../../theme/ThemeContext';
import { Text } from '../../../components/Text';
import { RootStackParamList } from '../../../navigation/AppNavigator';
import { Button } from '../../../components/Button';
import { CalendarCard } from './CalendarCard';

export const HabitFormScreen = () => {
  const { addHabit, updateHabit, deleteHabit, completions } = useHabits();
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'HabitForm'>>();
  const editingHabit = route.params?.habit;

  const [name, setName] = React.useState(editingHabit?.name || '');
  const [reminder, setReminder] = React.useState(editingHabit?.reminder || '');

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a habit name');
      return;
    }

    if (editingHabit) {
      updateHabit({ ...editingHabit, name, reminder });
    } else {
      addHabit(name, 1, reminder);
    }
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('Delete Habit', 'Are you sure you want to delete this habit?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteHabit(editingHabit!.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.content}>
        <View style={styles.section}>
          <Text
            variant="label"
            color={theme.textSecondary}
            style={styles.label}
          >
            Habit Name
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.surface,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            placeholder="e.g. Morning Meditation"
            placeholderTextColor={theme.textSecondary}
            value={name}
            onChangeText={setName}
            autoFocus={!editingHabit}
          />
        </View>

        <View style={styles.section}>
          <Text
            variant="label"
            color={theme.textSecondary}
            style={styles.label}
          >
            Daily Reminder (HH:mm)
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.surface,
                color: theme.text,
                borderColor: theme.border,
              },
            ]}
            placeholder="e.g. 08:00"
            placeholderTextColor={theme.textSecondary}
            value={reminder}
            onChangeText={setReminder}
            keyboardType="numbers-and-punctuation"
          />
          <Text
            variant="caption"
            color={theme.textSecondary}
            style={styles.helper}
          >
            Leave blank if you don't want reminders.
          </Text>
        </View>

        <View style={styles.footer}>
          <Button
            label={editingHabit ? 'Update Habit' : 'Create Habit'}
            onPress={handleSave}
            variant="primary"
          />

          {editingHabit && (
            <>
              <CalendarCard
                habitId={editingHabit.id}
                completions={completions}
              />
              <Pressable onPress={handleDelete} style={styles.deleteButton}>
                <Trash2 color={theme.error} size={20} />
                <Text
                  variant="body"
                  color={theme.error}
                  style={{ marginLeft: 8 }}
                >
                  Delete Habit
                </Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
  },
  input: {
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  helper: {
    marginTop: 8,
  },
  footer: {
    marginTop: 20,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    padding: 12,
  },
});
