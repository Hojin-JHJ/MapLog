// src/screens/recommendation/RecommendationHistoryScreen.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import {useGetRecommendationHistory} from '@/hooks/queries/useRecommendations';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import RecommendationItem from '@/components/recommendation/RecommendationItem';

function RecommendationHistoryScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const {
    data: history,
    isLoading,
    isError,
    error,
  } = useGetRecommendationHistory();

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
        <Text style={styles.infoText}>추천 기록을 불러오는 중...</Text>
      </View>
    );
  }

  if (isError) {
    console.error('Recommendation History Error:', error);
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>
          추천 기록을 불러오는데 실패했습니다.
        </Text>
        {__DEV__ && (
          <Text style={styles.errorDetailText}>
            {error instanceof Error ? error.message : 'Unknown error'}
          </Text>
        )}
      </View>
    );
  }

  if (!Array.isArray(history)) {
    console.error('History Data is not an array:', history);
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>데이터 형식이 올바르지 않습니다.</Text>
      </View>
    );
  }

  if (history.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.infoText}>추천 기록이 없습니다.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={history}
        renderItem={({item}) => <RecommendationItem item={item} />}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.listContentContainer}
      />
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
    },
    infoText: {
      fontSize: 16,
      color: colors[theme].GRAY_700,
      marginTop: 15,
    },
    errorText: {
      fontSize: 16,
      color: colors[theme].RED_500,
      textAlign: 'center',
    },
    errorDetailText: {
      marginTop: 10,
      fontSize: 12,
      color: colors[theme].GRAY_500,
      textAlign: 'center',
    },
    listContentContainer: {
      padding: 20,
    },
  });

export default RecommendationHistoryScreen;
