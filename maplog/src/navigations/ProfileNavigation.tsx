import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import ProfileScreen from '@/screens/profile/ProfileScreen';
import EditProfileScreen from '@/screens/profile/EditProfileScreen';
import TCTIScreen from '@/screens/tcti/TCTIScreen';
import useThemeStore from '@/store/theme';
import {colors} from '@/constants/colors';
import DrawerButton from '@/components/common/DrawerButton';
import {ProfileStackParamList} from '@/types/navigation';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';

const Stack = createStackNavigator<ProfileStackParamList>();

export function ProfileStack() {
  const {theme} = useThemeStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerBackButtonDisplayMode: 'minimal',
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
        name="Profile"
        component={ProfileScreen}
        options={({navigation}) => ({
          title: '프로필',
          headerLeft: () => <DrawerButton />,
          headerRight: () => (
            <FontAwesome6
              name="pencil"
              iconStyle="solid"
              size={20}
              color={colors[theme].BLACK}
              onPress={() => navigation.navigate('EditProfile')}
              style={{marginRight: 15}}
            />
          ),
        })}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          title: '프로필 수정',
          cardStyle: {
            backgroundColor: colors[theme].WHITE,
          },
        }}
      />
      <Stack.Screen
        name="TCTI"
        component={TCTIScreen}
        options={{
          title: 'TCTI',
          cardStyle: {
            backgroundColor: colors[theme].WHITE,
          },
        }}
      />
    </Stack.Navigator>
  );
}
