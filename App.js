import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Buildstrap } from 'react-native-buildstrap';
import HomeScreen from './Screens/HomeScreen';
import { enableScreens } from 'react-native-screens';
import SensorDHTScreen from './Screens/SensorDHTScreen';
import { dark, light } from './Themes/Theme';

enableScreens()
const Tab = createBottomTabNavigator()

export default function App() {
  const MQTTConfig = {
    url: "tcp//broker.hivemq.com:1883",
    topics: "Matheus/Sensor"
  }

  return (
    <Buildstrap customThemes={{dark, light}}>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{headerShown:false}}>
          <Tab.Screen name='Home' component={HomeScreen}/>
          <Tab.Screen name='Sensor' component={SensorDHTScreen}/>
        </Tab.Navigator>
      </NavigationContainer>
    </Buildstrap>
  );
}


