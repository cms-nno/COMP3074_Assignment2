import { View, Text, Pressable, StyleSheet } from 'react-native';

// React Navigation automatically passes `navigation` as a prop to every screen
export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Full Name</Text>
        <Text style={styles.value}>Carlos Macdonald-Simas</Text>

        <Text style={styles.label}>student ID</Text>
        <Text style={styles.value}>101438565</Text>
      </View>

      {/* Second way back to Main (the drawer is the first) */}
      <Pressable style={styles.button} onPress={() => navigation.navigate('Main')}>
        <Text style={styles.buttonText}>Back to Calculator</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f6f8', justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 24, elevation: 3 },
  label: { fontSize: 14, color: '#666', marginTop: 12 },
  value: { fontSize: 22, fontWeight: 'bold', color: '#222' },
  button: { marginTop: 24, backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});