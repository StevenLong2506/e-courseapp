import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './screens/Home/Home';
import Lessons from './screens/Home/Lessons';
import { NavigationContainer } from '@react-navigation/native';
import LessonDetail from './screens/Home/LessonDetail';

const Stack = createNativeStackNavigator();
const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name='course' component={Home} options={{title: 'Khóa học'}} />
      <Stack.Screen name='lesson' component={Lessons} options={{title: 'Bài học'}} />
      <Stack.Screen name='lesson-detail' component={LessonDetail} options={{title:'Chi tiết bài học'}} />
    </Stack.Navigator>
  );
}

const App = () => {
  return (
    <NavigationContainer>
      <StackNavigator/>
    </NavigationContainer>
  );
}
export default App;