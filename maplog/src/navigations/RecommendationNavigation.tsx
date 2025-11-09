import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import useThemeStore from '@/store/theme';
import {colors} from '@/constants/colors';
import DrawerButton from '@/components/common/DrawerButton';
import {RecommendationStackParamList} from '@/types/navigation';
import RecommendationScreen from '@/screens/recommendation/RecommendationScreen';
import GetRecommendationScreen from '@/screens/recommendation/GetRecommendationScreen';
import RecommendationHistoryScreen from '@/screens/recommendation/RecommendationHistoryScreen';

const Stack = createStackNavigator<RecommendationStackParamList>();

export function RecommendationStack() {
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
          fontSize: 20,
        },
        cardStyle: {
          backgroundColor: colors[theme].WHITE,
        },
      }}>
      <Stack.Screen
        name="RecommendationHome"
        component={RecommendationScreen}
        options={{
          title: 'AI 추천 여행지 ✈️',
          headerLeft: () => <DrawerButton />,
        }}
      />
      <Stack.Screen
        name="GetRecommendation"
        component={GetRecommendationScreen}
        options={{title: '새 추천 받기'}}
      />
      <Stack.Screen
        name="RecommendationHistory"
        component={RecommendationHistoryScreen}
        options={{title: '추천 히스토리'}}
      />
    </Stack.Navigator>
  );
}
