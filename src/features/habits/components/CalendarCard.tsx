import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  startOfWeek,
  endOfWeek,
  isToday,
} from 'date-fns';
import { Text } from '../../../components/Text';
import { useTheme } from '../../../theme/ThemeContext';

interface CalendarProps {
  habitId: string;
  completions: Record<string, number>;
}

export const CalendarCard: React.FC<CalendarProps> = ({
  habitId,
  completions,
}) => {
  const { theme } = useTheme();

  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <Text variant="h3" style={styles.title}>
        {format(now, 'MMMM yyyy')}
      </Text>

      <View style={styles.weekDays}>
        {weekDays.map((day, i) => (
          <Text
            key={i}
            variant="caption"
            color={theme.textSecondary}
            style={styles.dayCell}
          >
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {days.map((day, i) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const isCompleted = !!completions[`${habitId}:${dateStr}`];
          const isCurrentMonth = isSameMonth(day, now);
          const isCurrentDay = isToday(day);

          return (
            <View key={i} style={styles.dayCell}>
              <View
                style={[
                  styles.dayInner,
                  isCompleted && { backgroundColor: theme.primary },
                  !isCompleted &&
                    isCurrentDay && {
                      borderColor: theme.primary,
                      borderWidth: 1,
                    },
                ]}
              >
                <Text
                  variant="caption"
                  color={
                    isCompleted
                      ? 'white'
                      : !isCurrentMonth
                      ? theme.textSecondary + '40'
                      : theme.text
                  }
                  weight={isCurrentDay ? 'bold' : 'normal'}
                >
                  {format(day, 'd')}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const { width } = Dimensions.get('window');
const cellSize = (width - 72) / 7;

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginTop: 20,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: cellSize,
    height: cellSize,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayInner: {
    width: cellSize * 0.8,
    height: cellSize * 0.8,
    borderRadius: cellSize * 0.4,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
