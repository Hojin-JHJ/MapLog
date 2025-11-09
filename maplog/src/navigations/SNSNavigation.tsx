import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SNSHomeScreen from '@/screens/sns/SNSHomeScreen';
import {colors} from '@/constants/colors';
import useThemeStore from '@/store/theme';
import DrawerButton from '@/components/common/DrawerButton';
import {SNSStackParamList} from '@/types/navigation';
import SNSDetailScreen from '@/screens/sns/SNSDetailScreen';
import Ionicons from '@react-native-vector-icons/ionicons';
import ImageZoomScreen from '@/screens/feed/ImageZoomScreen';
import CommentModalScreen from '@/screens/sns/CommentModalScreen';
import SNSUserScreen from '@/screens/sns/SNSUserScreen';

const Stack = createStackNavigator<SNSStackParamList>();

export function SNSStack() {
  const {theme} = useThemeStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTintColor: colors[theme].BLACK,
        headerStyle: {
          backgroundColor: colors[theme].WHITE,
          shadowColor: colors[theme].GRAY_500,
        },
        headerTitleStyle: {
          fontSize: 16,
        },
        cardStyle: {
          backgroundColor: colors[theme].WHITE,
        },
      }}>
      <Stack.Screen
        name="SNSHome"
        component={SNSHomeScreen}
        options={{
          title: 'SNS',
          headerLeft: () => <DrawerButton />,
        }}
      />
      <Stack.Screen
        name="SNSDetail"
        component={SNSDetailScreen}
        options={({navigation}) => ({
          title: 'SNS',
          headerLeft: () => (
            <Ionicons
              name="chevron-back"
              size={30}
              color={colors[theme].BLACK}
              onPress={() => navigation.goBack()}
            />
          ),
        })}
      />
      <Stack.Screen
        name="ImageZoom"
        component={ImageZoomScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CommentModal"
        component={CommentModalScreen}
        options={{
          presentation: 'modal',
          headerTitle: '댓글',
        }}
      />
      <Stack.Screen
        name="SNSUser"
        component={SNSUserScreen}
        options={{title: 'SNS'}}
      />
    </Stack.Navigator>
  );
}
