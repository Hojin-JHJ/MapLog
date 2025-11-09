import React from 'react';
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {StackNavigationProp, StackScreenProps} from '@react-navigation/stack';
import Ionicons from '@react-native-vector-icons/ionicons';
import {SNSStackParamList} from '@/types/navigation';
import {colors} from '@/constants/colors';
import {baseUrls} from '@/api/axios';
import {getDateWithSeparator} from '@/utils/date';
import useThemeStore, {Theme} from '@/store/theme';
import useGetSNSPost from '@/hooks/queries/useGetSNSPost';
import ImageCarousel from '@/components/common/ImageCarousel';
import {useNavigation} from '@react-navigation/native';
import useMutateLike from '@/hooks/queries/useMutateLike';
import CommentPreview from '@/components/comment/CommentPreview';

type Props = StackScreenProps<SNSStackParamList, 'SNSDetail'>;
type Navigation = StackNavigationProp<SNSStackParamList>;

function SNSDetailScreen({route}: Props) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const navigation = useNavigation<Navigation>();
  const {id} = route.params;
  const {data: post, isPending, isError} = useGetSNSPost(id);
  const likeMutation = useMutateLike();

  const handlePressImage = (index: number) => {
    if (!post) {
      return;
    }
    navigation.navigate('ImageZoom', {id: post.id, index});
  };

  if (isPending || isError || !post) {
    return <View />;
  }

  const handlePressComment = () => {
    if (!post) {
      return;
    }
    navigation.navigate('CommentModal', {postId: post.id});
  };

  const handleProfilePress = () => {
    if (post.user) {
      navigation.navigate('SNSUser', {userId: post.user.id});
    }
  };

  const tctiResult = post.user?.tcti?.result;

  return (
    <>
      <ScrollView>
        <Pressable onPress={handleProfilePress}>
          <View style={styles.profileContainer}>
            <View style={styles.userInfoContainer}>
              <Image
                source={
                  post.user?.imageUri
                    ? {
                        uri: `${
                          Platform.OS === 'ios'
                            ? baseUrls.ios
                            : baseUrls.android
                        }/${post.user.imageUri}`,
                      }
                    : require('@/assets/default-user.png')
                }
                style={styles.profileImage}
              />
              <Text style={styles.nickname}>
                {post.user?.nickname ?? '알 수 없음'}
              </Text>
            </View>

            {tctiResult && <Text style={styles.tctiText}>#{tctiResult}</Text>}
          </View>
        </Pressable>
        <View style={styles.imageContainer}>
          <ImageCarousel images={post.imageUris} onPress={handlePressImage} />
        </View>
        <View style={styles.interactionContainer}>
          <Pressable
            onPress={() => likeMutation.mutate(post)}
            style={styles.iconContainer}>
            <Ionicons
              name={post.isLiked ? 'heart' : 'heart-outline'}
              size={34}
              color={post.isLiked ? colors[theme].RED_500 : colors[theme].BLACK}
            />
          </Pressable>
          <Text style={styles.likeCountText}>{post.likesCount ?? 0}</Text>
        </View>

        <View style={styles.contentsContainer}>
          <View style={styles.addressContainer}>
            <Ionicons
              name="location"
              size={10}
              color={colors[theme].GRAY_500}
            />
            <Text
              style={styles.addressText}
              ellipsizeMode="tail"
              numberOfLines={1}>
              {post.address}
            </Text>
          </View>

          <Text style={styles.titleText}>{post.title}</Text>

          <View style={styles.infoContainer}>
            <View style={styles.infoRow}>
              <View style={styles.infoColumn}>
                <Text style={styles.infoColumnKeyText}>방문날짜</Text>
                <Text style={styles.infoColumnValueText}>
                  {getDateWithSeparator(post.date, '.')}
                </Text>
              </View>
              <View style={styles.infoColumn}>
                <Text style={styles.infoColumnKeyText}>평점</Text>
                <Text style={styles.infoColumnValueText}>{post.score}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.descriptionText}>{post.description}</Text>
        </View>

        <View style={{height: 10, backgroundColor: colors[theme].GRAY_100}} />
        <CommentPreview
          comments={post.comment}
          commentCount={post.commentsCount}
          onPress={handlePressComment}
        />
      </ScrollView>
    </>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    header: {
      zIndex: 1,
      position: 'absolute',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: '100%',
    },
    imageContainer: {
      width: Dimensions.get('screen').width,
      height: Dimensions.get('screen').width,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    imageContentsContainer: {
      paddingVertical: 15,
      backgroundColor: colors[theme].WHITE,
      marginBottom: 10,
    },
    emptyImageContainer: {
      height: Dimensions.get('screen').width,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors[theme].GRAY_200,
    },
    contentsContainer: {
      margin: 20,
      backgroundColor: colors[theme].WHITE,
      bottom: 15,
      marginBottom: 10,
    },
    profileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      marginTop: 6,
      marginBottom: 10,
      marginLeft: 10,
    },
    profileImage: {
      width: 35,
      height: 35,
      borderRadius: 20,
    },
    nickname: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    addressContainer: {
      gap: 5,
      marginBottom: 10,
      flexDirection: 'row',
      alignItems: 'center',
    },
    addressText: {
      color: colors[theme].GRAY_500,
      fontSize: 14,
    },
    titleText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    infoContainer: {
      marginVertical: 10,
      gap: 8,
    },
    infoRow: {
      flexDirection: 'row',
    },
    infoColumn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    infoColumnKeyText: {
      color: colors[theme].BLACK,
    },
    infoColumnValueText: {
      color: colors[theme].PINK_700,
    },
    descriptionText: {
      color: colors[theme].BLACK,
      lineHeight: 25,
      fontSize: 16,
    },
    bottomContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      paddingTop: 10,
      paddingHorizontal: 20,
      backgroundColor: colors[theme].WHITE,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderColor: colors[theme].GRAY_200,
    },
    interactionContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 5,
      gap: 3,
    },
    iconContainer: {
      padding: 3,
      marginLeft: 10,
    },
    likeCountText: {
      fontSize: 20,
      fontWeight: '500',
      color: colors[theme].BLACK,
      bottom: 1,
    },
    tctiText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors[theme].PINK_700,
      marginRight: 20,
    },
    userInfoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginLeft: 5,
    },
  });

export default SNSDetailScreen;
