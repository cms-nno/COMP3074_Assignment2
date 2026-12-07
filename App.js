import { useState } from 'react';
import { View, Text, Pressable, Modal, StatusBar, StyleSheet } from 'react-native';
import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

export default function App() {
  // Which screen is showing, and whether the drawer is open
  const [currentScreen, setCurrentScreen] = useState('Main');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // A small navigation object, so AboutScreen's navigation.navigate('Main') still works
  const navigation = {
    navigate: (screenName) => {
      setCurrentScreen(screenName);
      setDrawerOpen(false);
    },
  };

  return (
    <View style={styles.app}>
      {/* Header with the ☰ button that opens the drawer */}
      <View style={styles.header}>
        <Pressable onPress={() => setDrawerOpen(true)} hitSlop={12}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>
          {currentScreen === 'Main' ? 'Pay Calculator' : 'About'}
        </Text>
      </View>

      {/* Show the current screen */}
      {currentScreen === 'Main'
        ? <MainScreen navigation={navigation} />
        : <AboutScreen navigation={navigation} />}

      {/* The navigation drawer */}
      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.drawerRow}>
          <View style={styles.drawer}>
            <Text style={styles.drawerTitle}>Menu</Text>
            <DrawerItem
              label="Pay Calculator"
              active={currentScreen === 'Main'}
              onPress={() => navigation.navigate('Main')}
            />
            <DrawerItem
              label="About"
              active={currentScreen === 'About'}
              onPress={() => navigation.navigate('About')}
            />
          </View>
          {/* Tapping the grey area closes the drawer */}
          <Pressable style={styles.backdrop} onPress={() => setDrawerOpen(false)} />
        </View>
      </Modal>
    </View>
  );
}

function DrawerItem({ label, active, onPress }) {
  return (
    <Pressable style={[styles.item, active && styles.itemActive]} onPress={onPress}>
      <Text style={[styles.itemText, active && styles.itemTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: '#f4f6f8' },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 16,
    paddingTop: (StatusBar.currentHeight || 0) + 12, paddingBottom: 14, paddingHorizontal: 16,
    backgroundColor: '#fff', elevation: 3,
  },
  menuIcon: { fontSize: 26, color: '#222' },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#222' },
  drawerRow: { flex: 1, flexDirection: 'row' },
  drawer: {
    width: '72%', backgroundColor: '#fff',
    paddingTop: (StatusBar.currentHeight || 0) + 20, paddingHorizontal: 12, elevation: 8,
  },
  drawerTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, marginLeft: 8, color: '#222' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  item: { padding: 14, borderRadius: 8, marginBottom: 6 },
  itemActive: { backgroundColor: '#e0e7ff' },
  itemText: { fontSize: 16, color: '#333' },
  itemTextActive: { color: '#2563eb', fontWeight: '600' },
});