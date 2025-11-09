import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  Image,
  Platform,
  View,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {SNSStackParamList} from '@/types/navigation';
import {Post} from '@/types/domain';
import {baseUrls} from '@/api/axios';
import {getDateWithSeparator} from '@/utils/date';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';
import useMutateLike from '@/hooks/queries/useMutateLike';
import Ionicons from '@react-native-vector-icons/ionicons';

type Navigation = StackNavigationProp<SNSStackParamList>;

interface SNSItemProps {
  post: Post;
}

function SNSItem({post}: SNSItemProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const navigation = useNavigation<Navigation>();
  const likeMutation = useMutateLike();

  const handlePressItem = () => {
    navigation.navigate('SNSDetail', {id: post.id});
  };

  const handleLike = () => {
    likeMutation.mutate(post);
  };

  const handlePressComment = () => {
    navigation.navigate('CommentModal', {postId: post.id});
  };

  const handlePressProfile = () => {
    if (post.user) {
      navigation.navigate('SNSUser', {userId: post.user.id});
    }
  };

  const tctiResult = post.user?.tcti?.result;

  return (
    <View style={styles.container}>
      <Pressable onPress={handlePressProfile}>
        <View style={styles.profileContainer}>
          <View style={styles.userInfoContainer}>
            <Image
              style={styles.profileImage}
              source={
                post.user?.imageUri
                  ? {
                      uri: `${
                        Platform.OS === 'ios' ? baseUrls.ios : baseUrls.android
                      }/${post.user.imageUri}`,
                    }
                  : require('@/assets/default-user.png')
              }
            />
            <Text style={styles.nickname} numberOfLines={1}>
              {post.user?.nickname ?? '알 수 없음'}
            </Text>
          </View>
          {tctiResult && <Text style={styles.tctiText}>#{tctiResult}</Text>}
        </View>
      </Pressable>

      <Pressable onPress={handlePressItem}>
        {post.imageUris.length > 0 && (
          <View style={styles.imageContainer}>
            <Image
              style={styles.image}
              source={{
                uri: `${
                  Platform.OS === 'ios' ? baseUrls.ios : baseUrls.android
                }/${post.imageUris[0].uri}`,
              }}
              resizeMode="cover"
            />
          </View>
        )}
        {post.imageUris.length === 0 && (
          <View style={[styles.imageContainer, styles.emptyImageContainer]}>
            <Text style={styles.descriptionText}>No Image</Text>
          </View>
        )}
      </Pressable>

      <View style={styles.interactionContainer}>
        <Pressable onPress={handleLike} style={styles.buttonContainer}>
          <Ionicons
            name={post.isLiked ? 'heart' : 'heart-outline'}
            size={24}
            color={post.isLiked ? colors[theme].RED_500 : colors[theme].BLACK}
          />
          <Text style={styles.countText}>{post.likesCount ?? 0}</Text>
        </Pressable>

        <Pressable onPress={handlePressComment} style={styles.buttonContainer}>
          <Ionicons
            name="chatbubble-outline"
            size={22}
            color={colors[theme].BLACK}
          />
          <Text style={styles.countText}>{post.commentsCount ?? 0}</Text>
        </Pressable>
      </View>

      <Pressable onPress={handlePressItem}>
        <View style={styles.textContainer}>
          <Text style={styles.dateText}>
            {getDateWithSeparator(post.date, '/')}
          </Text>
          <Text style={styles.titleText}>{post.title}</Text>
        </View>
      </Pressable>
    </View>
  );
}
const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      margin: 5,
    },
    imageContainer: {
      width: Dimensions.get('screen').width / 2 - 25,
      height: Dimensions.get('screen').width / 2 - 25,
    },
    image: {
      width: '100%',
      height: '100%',
      borderRadius: 5,
    },
    emptyImageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: colors[theme].GRAY_200,
      borderWidth: 1,
      borderRadius: 5,
    },
    textContainer: {
      marginBottom: 10,
      gap: 2,
      marginLeft: 1,
    },
    dateText: {
      color: colors[theme].PINK_700,
      fontWeight: '600',
      fontSize: 12,
    },
    titleText: {
      color: colors[theme].BLACK,
      fontWeight: '500',
      fontSize: 13,
    },
    descriptionText: {
      color: colors[theme].GRAY_500,
      fontSize: 13,
    },
    profileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 7,
      marginBottom: 10,
    },
    profileImage: {
      width: 23,
      height: 23,
      borderRadius: 20,
    },
    nickname: {
      fontSize: 14,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    interactionContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 5,
      gap: 3,
    },
    buttonContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    countText: {
      fontSize: 14,
      marginRight: 5,
      color: colors[theme].GRAY_700,
    },
    tctiText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors[theme].PINK_700,
      marginRight: 5,
    },
    userInfoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
  });

export default SNSItem;
