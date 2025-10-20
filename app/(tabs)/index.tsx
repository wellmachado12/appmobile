import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StyleSheet } from 'react-native';
import { Image } from 'expo-image'

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.card}>
          <ThemedText type="title" style={styles.petName}>
          Oreo
        </ThemedText>

        <ThemedText type="subtitle" style={styles.jobTitle}>
          Gato, 1 ano, Siamês
        </ThemedText>

        <ThemedView style={styles.divider} />

        <ThemedText style={styles.petInfo}>
          Ele é um grude com a minha mãe.
        </ThemedText>
        <ThemedText style={styles.petInfo}>
          Adora carinho, mas quando ele quer.
        </ThemedText>
        <ThemedText style={styles.petInfo}>
          Incomoda a outra gata, até ela encher ele a tapa.
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#a526e0',
  },
  card: {
    width: '90%',
    padding: 25,
    borderRadius: 15,
    backgroundColor: '#a582b5',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  petName: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#0f0f0f',
    marginBottom: 5,
  },
  jobTitle: {
    color: '#ffffff',
    marginBottom: 20,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#DCDCDC',
    marginBottom: 20,
  },
  petInfo: {
    fontSize: 16,
    color: '#000000',
    fontWeight: 'bold',
    marginBottom: 10,
  },
});