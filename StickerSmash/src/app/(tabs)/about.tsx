import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>О проекте</Text>
        <Text style={styles.text}>
          Учебный проект на базе React Native и Expo (группа КИСП-25, Ребров Ерхан).
        </Text>
        <Text style={styles.item}>• ПР №1: настройка проекта, навигация и экран редактора</Text>
        <Text style={styles.item}>• ПР №2: выбор фото, модальное окно, жесты и скриншот</Text>
        <Text style={styles.item}>• ПР №3: web/mobile сохранение и вкладка «Время и дата»</Text>
        <Text style={styles.item}>• ПР №4: разработка начальной страницы приложения</Text>
        <Text style={styles.item}>• ПР №5: планирование функционала (таблица as is | to be)</Text>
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
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#31363f',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#464c55',
    gap: 10,
  },
  title: {
    color: '#ffd33d',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  text: {
    color: '#e5e7eb',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 6,
  },
  item: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 20,
  },
});
