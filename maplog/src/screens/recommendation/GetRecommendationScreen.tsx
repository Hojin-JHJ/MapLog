import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Button,
  Alert,
} from 'react-native';
import {useGenerateRecommendation} from '@/hooks/queries/useRecommendations'; // 새 추천 생성 훅
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import {useNavigation} from '@react-navigation/native';

function GetRecommendationScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const navigation = useNavigation();
  const {
    mutate: generateMutate,
    isPending,
    isError,
    error,
  } = useGenerateRecommendation();

  useEffect(() => {
    generateMutate(undefined, {
      onSuccess: () => {
        navigation.goBack();
      },
      onError: err => {
        console.error('Generate Recommendation Error:', err);
        Alert.alert('오류', '추천 생성에 실패했습니다. 다시 시도해주세요.');
      },
    });
  }, [generateMutate, navigation]);

  if (isPending) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
        <Text style={styles.infoText}>AI가 맞춤 여행지를 생성 중입니다...</Text>
        <Text style={styles.infoText}>잠시만 기다려 주세요.</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>추천 생성 중 오류가 발생했습니다.</Text>
        {__DEV__ && (
          <Text style={styles.errorDetailText}>
            {error instanceof Error ? error.message : 'Unknown error'}
          </Text>
        )}
        <View style={styles.buttonContainer}>
          <Button title="다시 시도" onPress={() => generateMutate()} />
          <Button title="돌아가기" onPress={() => navigation.goBack()} />
        </View>
      </View>
    );
  }

  return <View style={[styles.container, styles.center]}></View>;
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
    },
    infoText: {
      marginTop: 15,
      fontSize: 16,
      color: colors[theme].GRAY_700,
      textAlign: 'center',
    },
    errorText: {
      fontSize: 16,
      color: colors[theme].RED_500,
      textAlign: 'center',
      marginBottom: 10,
    },
    errorDetailText: {
      fontSize: 12,
      color: colors[theme].GRAY_500,
      textAlign: 'center',
      marginBottom: 20,
    },
    buttonContainer: {
      marginTop: 20,
      flexDirection: 'row',
      gap: 15,
    },
  });

export default GetRecommendationScreen;
