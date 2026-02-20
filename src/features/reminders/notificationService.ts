import notifee, {
  TriggerType,
  RepeatFrequency,
  TimestampTrigger,
  AndroidImportance,
} from '@notifee/react-native';

export const notificationService = {
  requestPermission: async () => {
    await notifee.requestPermission();
  },

  scheduleReminder: async (
    habitId: string,
    habitName: string,
    time: string,
  ) => {
    // time is in HH:mm format
    const [hours, minutes] = time.split(':').map(Number);

    const now = new Date();
    const triggerDate = new Date();
    triggerDate.setHours(hours);
    triggerDate.setMinutes(minutes);
    triggerDate.setSeconds(0);

    // If time is in the past, schedule for tomorrow
    if (triggerDate <= now) {
      triggerDate.setDate(triggerDate.getDate() + 1);
    }

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: triggerDate.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
    };

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'habit-reminders',
      name: 'Habit Reminders',
      importance: AndroidImportance.HIGH,
    });

    await notifee.createTriggerNotification(
      {
        id: habitId,
        title: 'Time for your habit!',
        body: `Don't forget to ${habitName} today.`,
        android: {
          channelId,
          pressAction: {
            id: 'default',
          },
        },
      },
      trigger,
    );
  },

  cancelReminder: async (habitId: string) => {
    await notifee.cancelNotification(habitId);
  },
};
