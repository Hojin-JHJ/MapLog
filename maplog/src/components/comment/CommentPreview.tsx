import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import {Comment} from '@/types/domain';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';

interface CommentPreviewProps {
  comments?: Comment[];
  commentCount?: number;
  onPress: () => void;
}

function CommentPreview({
  comments = [],
  commentCount = 0,
  onPress,
}: CommentPreviewProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Text style={styles.commentCountText}>
        댓글 {commentCount}개 모두 보기
      </Text>
      {comments.map(comment => (
        <View key={comment.id} style={styles.commentContainer}>
          <Text style={styles.commentUserText}>{comment.user.nickname}</Text>
          <Text style={styles.commentText} numberOfLines={2}>
            {comment.content}
          </Text>
        </View>
      ))}
    </Pressable>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      padding: 20,
      backgroundColor: colors[theme].WHITE,
    },
    commentCountText: {
      fontSize: 15,
      fontWeight: '600',
      color: colors[theme].GRAY_700,
      marginBottom: 15,
    },
    commentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 5,
    },
    commentUserText: {
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    commentText: {
      flex: 1,
      color: colors[theme].BLACK,
    },
  });

export default CommentPreview;
