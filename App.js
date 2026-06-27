import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LandingScreen from './src/screens/LandingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import DonorDashboardScreen from './src/screens/DonorDashboardScreen';
import HospitalDashboardScreen from './src/screens/HospitalDashboardScreen';
import WardMemberDashboardScreen from './src/screens/WardMemberDashboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Landing" component={LandingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="DonorDashboard" component={DonorDashboardScreen} />
        <Stack.Screen name="HospitalDashboard" component={HospitalDashboardScreen} />
        <Stack.Screen name="WardMemberDashboard" component={WardMemberDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#faf8ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e11d48',
  },
  subtitle: {
    fontSize: 16,
    color: '#7a6f68',
    marginTop: 8,
  }
});
