import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

function formatTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function formatDateWithUnderscore(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}_${month}_${year}`;
}

export default function TimeScreen() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.caption}>Текущее время</Text>
        <Text style={styles.timeText}>{formatTime(now)}</Text>
        <View style={styles.divider} />
        <Text style={styles.caption}>Дата (день_месяц_год)</Text>
        <Text style={styles.dateText}>{formatDateWithUnderscore(now)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#31363f',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#ffd33d',
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  caption: {
    color: '#9ca3af',
    fontSize: 13,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  timeText: {
    color: '#ffd33d',
    fontSize: 44,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#464c55',
    marginVertical: 20,
  },
  dateText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
});
