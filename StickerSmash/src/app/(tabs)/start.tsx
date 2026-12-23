import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

interface QuickAction {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: '/' | '/time' | '/about';
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    title: 'Редактор стикеров',
    subtitle: 'Выберите фото, добавьте стикер и сохраните результат',
    icon: 'color-wand-outline',
    route: '/',
  },
  {
    title: 'Время и дата',
    subtitle: 'Текущие часы и дата в формате ДД_ММ_ГГГГ',
    icon: 'time-outline',
    route: '/time',
  },
  {
    title: 'О приложении',
    subtitle: 'Информация о проекте и выполненных практических работах',
    icon: 'information-circle-outline',
    route: '/about',
  },
];

export default function StartScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Ionicons name="sparkles" size={16} color="#25292e" />
          <Text style={styles.badgeText}>КИСП-25 • Ребров Ерхан</Text>
        </View>
        <Text style={styles.title}>StickerSmash</Text>
        <Text style={styles.subtitle}>
          Мобильное приложение для редактирования фотографий со стикерами, жестами и быстрым
          сохранением результата.
        </Text>
        <Pressable style={styles.primaryButton} onPress={() => router.push('/')}>
          <Ionicons name="images-outline" size={20} color="#25292e" />
          <Text style={styles.primaryButtonText}>Открыть редактор</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Разделы приложения</Text>

      <View style={styles.list}>
        {QUICK_ACTIONS.map((item) => (
          <Pressable
            key={item.route}
            style={styles.actionCard}
            onPress={() => router.push(item.route)}
          >
            <View style={styles.iconBox}>
              <Ionicons name={item.icon} size={24} color="#ffd33d" />
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </Pressable>
        ))}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>6</Text>
          <Text style={styles.statLabel}>Стикеров</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>4</Text>
          <Text style={styles.statLabel}>Вкладки</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>Web / Mobile</Text>
          <Text style={styles.statLabel}>Платформы</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  content: {
    padding: 20,
    paddingBottom: 36,
    gap: 16,
  },
  heroCard: {
    backgroundColor: '#31363f',
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: '#464c55',
    gap: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#ffd33d',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 6,
  },
  badgeText: {
    color: '#25292e',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 22,
  },
  primaryButton: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffd33d',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    color: '#25292e',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  list: {
    gap: 12,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#31363f',
    borderRadius: 16,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: '#3f454e',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  cardSubtitle: {
    color: '#9ca3af',
    fontSize: 13,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#31363f',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3f454e',
  },
  statValue: {
    color: '#ffd33d',
    fontSize: 16,
    fontWeight: '700',
  },
  statLabel: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 4,
  },
});
