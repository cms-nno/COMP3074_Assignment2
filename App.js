import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

// Creates a drawer navigator object that holds our screens
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    // NavigationContainer manages navigation state for the whole app (wrap it once, at the top)
    <NavigationContainer>
      {/* The app opens on "Main" first */}
      <Drawer.Navigator initialRouteName="Main">
        <Drawer.Screen
          name="Main"
          component={MainScreen}
          options={{ title: 'Pay Calculator' }}
        />
        <Drawer.Screen
          name="About"
          component={AboutScreen}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}