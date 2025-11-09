import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import {useGetLatestRecommendation} from '@/hooks/queries/useRecommendations';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RecommendationStackParamList} from '@/types/navigation';
import CustomButton from '@/components/common/CustomButton';
import RecommendationItem from '@/components/recommendation/RecommendationItem';
import useAuth from '@/hooks/queries/useAuth';

type Navigation = StackNavigationProp<RecommendationStackParamList>;

function RecommendationScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const navigation = useNavigation<Navigation>();
  const {
    data: latestRecommendations,
    isLoading: isRecsLoading,
    isError: isRecsError,
    error: recsError,
  } = useGetLatestRecommendation();

  const {auth, isLogin} = useAuth();

  const handlePressRecommend = () => {
    navigation.navigate('GetRecommendation');
  };

  const handlePressHistory = () => {
    navigation.navigate('RecommendationHistory');
  };

  const goToTCTIScreen = () => {
    navigation.navigate('Profile' as any, {screen: 'TCTI'});
  };

  const isInitialLoading = isRecsLoading || !isLogin;

  if (isInitialLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
        <Text style={styles.infoText}>최근 추천을 불러오는 중...</Text>
      </View>
    );
  }

  if (!auth.tcti || !auth.tcti.result) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.infoText}>
          여행 추천을 받으려면 TCTI 검사가 필요합니다.
        </Text>
        <View style={styles.buttonContainer}>
          <CustomButton
            label="TCTI 검사하기"
            size="small"
            onPress={goToTCTIScreen}
          />
        </View>
      </View>
    );
  }

  if (isRecsError) {
    console.error('Latest Recommendation Error:', recsError);
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>
          최근 추천을 불러오는데 실패했습니다.
        </Text>
        <CustomButton
          label="새 추천 받기"
          size="small"
          onPress={handlePressRecommend}
        />
      </View>
    );
  }

  if (!latestRecommendations || latestRecommendations.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.infoText}>아직 추천 기록이 없어요.</Text>
        <Text style={styles.infoText}>새로운 추천을 받아 보세요!</Text>
        <View style={styles.buttonContainer}>
          <CustomButton
            label="새 추천 받기"
            size="small"
            onPress={handlePressRecommend}
          />
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={latestRecommendations}
        renderItem={({item}) => <RecommendationItem item={item} />}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.listContentContainer}
      />
      <View style={styles.bottomButtonContainer}>
        <CustomButton
          label="이전 추천 보기"
          size="small"
          onPress={handlePressHistory}
        />
        <CustomButton
          label="새 추천 받기"
          size="small"
          onPress={handlePressRecommend}
        />
      </View>
    </SafeAreaView>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors[theme].WHITE,
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      marginBottom: 70,
    },
    infoText: {
      fontSize: 16,
      color: colors[theme].GRAY_700,
      textAlign: 'center',
      marginBottom: 10,
    },
    errorText: {
      fontSize: 16,
      color: colors[theme].RED_500,
      textAlign: 'center',
      marginBottom: 20,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 20,
      color: colors[theme].BLACK,
      textAlign: 'center',
    },
    listContentContainer: {
      padding: 20,
      paddingBottom: 10,
    },
    bottomButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderTopWidth: 1,
      borderTopColor: colors[theme].GRAY_200,
      backgroundColor: colors[theme].WHITE,
    },
    buttonContainer: {
      marginTop: 20,
    },
  });

export default RecommendationScreen;
