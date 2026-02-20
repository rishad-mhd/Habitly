import React from 'react';
import { View, StyleSheet, Pressable, ScrollView, Switch } from 'react-native';
import { useTheme } from '../../../theme/ThemeContext';
import { Text } from '../../../components/Text';
import { Sun, Moon, Monitor } from 'lucide-react-native';

export const SettingsScreen = () => {
  const { theme, mode, setMode } = useTheme();

  const modes = [
    { id: 'system', label: 'System', icon: Monitor },
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
  ] as const;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.section}>
        <Text variant="label" color={theme.textSecondary} style={styles.label}>
          Appearance
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          {modes.map((m, index) => {
            const Icon = m.icon;
            const isSelected = mode === m.id;

            return (
              <Pressable
                key={m.id}
                onPress={() => setMode(m.id)}
                style={[
                  styles.option,
                  index !== modes.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: theme.divider,
                  },
                ]}
              >
                <View style={styles.optionLeft}>
                  <Icon
                    size={20}
                    color={isSelected ? theme.primary : theme.textSecondary}
                  />
                  <Text
                    variant="body"
                    style={{ marginLeft: 12 }}
                    color={isSelected ? theme.primary : theme.text}
                    weight={isSelected ? 'semibold' : 'normal'}
                  >
                    {m.label}
                  </Text>
                </View>
                {isSelected && (
                  <View
                    style={[styles.dot, { backgroundColor: theme.primary }]}
                  />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="label" color={theme.textSecondary} style={styles.label}>
          About
        </Text>
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              padding: 16,
            },
          ]}
        >
          <Text variant="h3">Habitly</Text>
          <Text
            variant="bodySm"
            color={theme.textSecondary}
            style={{ marginTop: 4 }}
          >
            Version 0.0.1
          </Text>
          <Text
            variant="bodySm"
            color={theme.textSecondary}
            style={{ marginTop: 12 }}
          >
            A minimal habit tracker focused on daily streaks and zero friction.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  label: {
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
