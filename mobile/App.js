import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { PenyediaAntrean } from './src/useQueue.js';

import QueueHomeScreen from './src/screens/QueueHomeScreen.js';
import TakeQueueScreen from './src/screens/TakeQueueScreen.js';
import MyQueueScreen from './src/screens/MyQueueScreen.js';

import { warna } from './src/theme.js';

const Tumpukan = createNativeStackNavigator();

export default function App() {
  return (
    <PenyediaAntrean>
      <NavigationContainer>
        <StatusBar style="light" />

        <Tumpukan.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: warna.utama },
            headerTintColor: '#ffffff',
            headerTitleStyle: { fontWeight: '700' },
            contentStyle: { backgroundColor: warna.latar },
          }}
        >
          <Tumpukan.Screen
            name="Antrean Saat Ini"
            component={QueueHomeScreen}
            options={{ title: 'QueueApp' }}
          />

          <Tumpukan.Screen
            name="Ambil Nomor"
            component={TakeQueueScreen}
          />

          <Tumpukan.Screen
            name="Nomor Saya"
            component={MyQueueScreen}
          />
        </Tumpukan.Navigator>
      </NavigationContainer>
    </PenyediaAntrean>
  );
}