import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {SNSStackParamList} from '@/types/navigation';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import {baseUrls} from '@/api/axios';
import useGetUserProfile from '@/hooks/queries/useGetSNSProfile';
import useGetSNSUserPosts from '@/hooks/queries/useGetSNSUserPosts';
import SNSUserItem from '@/components/sns/SNSUserItem';

type Props = StackScreenProps<SNSStackParamList, 'SNSUser'>;

function SNSUserScreen({route}: Props) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const {userId} = route.params;

  const profileQuery = useGetUserProfile(userId);
  const postsQuery = useGetSNSUserPosts(userId);

  const {
    data: profile,
    isLoading: isProfileLoading,
    isError: isProfileError,
    error: profileError,
  } = profileQuery;

  const {
    data: postsData,
    isLoading: isPostsLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch: refetchPosts,
  } = postsQuery;

  const [isRefreshing, setIsRefreshing] = useState(false);

  const allPosts = postsData?.pages.flat() || [];
  const isLoadingInitial = isProfileLoading || isPostsLoading;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([profileQuery.refetch(), refetchPosts()]);
    setIsRefreshing(false);
  };

  const handleEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  if (isLoadingInitial) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
        <Text style={styles.infoText}>사용자 정보를 불러오는 중...</Text>
      </View>
    );
  }

  if (isProfileError || !profile) {
    console.error('User Profile Error:', profileError);
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>
          사용자 프로필 정보를 불러올 수 없습니다.
        </Text>
        {__DEV__ && (
          <Text style={styles.errorDetailText}>
            {profileError instanceof Error
              ? profileError.message
              : 'Unknown error'}
          </Text>
        )}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={allPosts}
        keyExtractor={item => String(item.id)}
        renderItem={({item}) => <SNSUserItem post={item} />}
        numColumns={2}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator style={styles.loadingFooter} />
          ) : null
        }
        onRefresh={handleRefresh}
        refreshing={isRefreshing}
        ListHeaderComponent={
          <View style={styles.profileSection}>
            <View style={styles.headerContentWrapper}>
              <Image
                source={
                  profile.imageUri
                    ? {
                        uri: `${
                          Platform.OS === 'ios'
                            ? baseUrls.ios
                            : baseUrls.android
                        }/${profile.imageUri}`,
                      }
                    : require('@/assets/default-user.png')
                }
                style={styles.profileImage}
              />
              <View style={styles.profileTextContainer}>
                <View style={styles.nicknameTctiRow}>
                  <Text style={styles.nickname}>
                    {profile.nickname || '알 수 없음'}
                  </Text>
                  {profile.tcti?.result && (
                    <Text style={styles.tctiText}>#{profile.tcti.result}</Text>
                  )}
                </View>
                <View style={styles.detailTextRow}>
                  <Text style={styles.detailLabel}>나이 / 성별: </Text>
                  <Text style={styles.detailInfoText}>
                    {profile.age || '미설정'} /
                    {profile.gender === 'male'
                      ? ' 남성'
                      : profile.gender === 'female'
                      ? ' 여성'
                      : ' 미설정'}
                  </Text>
                </View>
                <View style={styles.detailTextRow}>
                  <Text style={styles.detailLabel}>주소: </Text>
                  <Text style={styles.detailInfoText}>
                    {profile.address || '미설정'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          !isPostsLoading && allPosts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.infoText}>작성한 SNS 게시물이 없습니다.</Text>
            </View>
          ) : null
        }
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {flex: 1, backgroundColor: colors[theme].WHITE},
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    emptyContainer: {
      paddingVertical: 50,
      alignItems: 'center',
    },
    infoText: {fontSize: 14, color: colors[theme].GRAY_700, marginBottom: 4},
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
    profileSection: {
      paddingVertical: 20,
      paddingHorizontal: 50,
      borderBottomWidth: 1,
      borderBottomColor: colors[theme].GRAY_200,
      marginBottom: 10,
    },
    headerContentWrapper: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 15,
      width: '100%',
    },
    profileImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors[theme].GRAY_200,
    },
    profileTextContainer: {
      flex: 1,
      gap: 2,
      marginLeft: 20,
    },
    nicknameTctiRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 5,
      marginBottom: 5,
    },
    nickname: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    tctiText: {
      fontSize: 18,
      fontWeight: '600',
      color: colors[theme].PINK_700,
    },
    detailTextRow: {
      flexDirection: 'row',
      gap: 4,
    },
    detailLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: colors[theme].BLACK,
    },
    detailInfoText: {
      fontSize: 14,
      color: colors[theme].GRAY_700,
    },
    profileInfo: {
      alignItems: 'center',
    },
    profileHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginBottom: 10,
    },
    listContainer: {
      paddingHorizontal: 15,
    },
    loadingFooter: {
      paddingVertical: 20,
      backgroundColor: colors[theme].WHITE,
    },
  });

export default SNSUserScreen;
