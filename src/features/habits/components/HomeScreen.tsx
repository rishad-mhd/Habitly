import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Plus,
  Settings as SettingsIcon,
  CheckCircle2,
  Circle,
} from 'lucide-react-native';
import { useHabits } from '../hooks/useHabits';
import { useTheme } from '../../../theme/ThemeContext';
import { Text } from '../../../components/Text';
import { RootStackParamList } from '../../../navigation/AppNavigator';
import { Habit } from '../types';
import { MotiView } from 'moti';

export const HomeScreen = () => {
  const { habits, streaks, toggleHabit, isCompletedToday } = useHabits();
  const { theme } = useTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderHabit = ({ item }: { item: Habit }) => {
    const isDone = isCompletedToday(item.id);
    const streak = streaks[item.id]?.currentStreak || 0;

    return (
      <MotiView
        from={{ opacity: 0, translateY: 10 }}
        animate={{ opacity: 1, translateY: 0 }}
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <Pressable
          style={styles.cardContent}
          onPress={() => navigation.navigate('HabitForm', { habit: item })}
        >
          <View>
            <Text variant="h3">{item.name}</Text>
            {streak > 0 && (
              <Text variant="caption" color={theme.primary} weight="semibold">
                🔥 {streak} day streak
              </Text>
            )}
          </View>

          <Pressable
            onPress={() => toggleHabit(item.id)}
            style={styles.checkButton}
          >
            {isDone ? (
              <CheckCircle2
                color={theme.success}
                size={32}
                fill={theme.success + '20'}
              />
            ) : (
              <Circle color={theme.border} size={32} />
            )}
          </Pressable>
        </Pressable>
      </MotiView>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <FlatList
        data={habits}
        renderItem={renderHabit}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text variant="body" color={theme.textSecondary} align="center">
              No habits yet. Tap the + to start your journey.
            </Text>
          </View>
        }
      />

      <View style={styles.fabContainer}>
        <Pressable
          onPress={() => navigation.navigate('Settings')}
          style={[
            styles.fab,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <SettingsIcon color={theme.text} size={24} />
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('HabitForm', {})}
          style={[styles.fabMain, { backgroundColor: theme.primary }]}
        >
          <Plus color="white" size={32} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 20,
    paddingBottom: 100,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkButton: {
    padding: 4,
  },
  empty: {
    marginTop: 100,
    paddingHorizontal: 40,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    left: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  fabMain: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
});
