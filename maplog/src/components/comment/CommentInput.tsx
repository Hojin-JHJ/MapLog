import React, {useState} from 'react';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  Pressable,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import useMutateCreateComment from '@/hooks/queries/useMutateCreateComment ';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import {Comment} from '@/types/domain';

interface CommentInputProps {
  postId: number;
  replyTarget?: Comment | null;
  onCancelReply?: () => void;
}

function CommentInput({postId, replyTarget, onCancelReply}: CommentInputProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const [text, setText] = useState('');
  const createComment = useMutateCreateComment();

  const handlePressSend = () => {
    if (text.trim().length === 0) {
      return;
    }

    createComment.mutate(
      {
        postId,
        parentId: replyTarget?.id,
        content: text,
      },
      {
        onSuccess: () => {
          setText('');
          onCancelReply?.();
        },
      },
    );
  };

  return (
    <View style={styles.container}>
      {replyTarget && (
        <View style={styles.replyInfoContainer}>
          <Text style={styles.replyInfoText}>
            @{replyTarget.user.nickname}님에게 답글 다는 중
          </Text>
          <Pressable onPress={onCancelReply}>
            <Ionicons
              name="close-circle"
              size={18}
              color={colors[theme].GRAY_500}
            />
          </Pressable>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="댓글 달기..."
          multiline
        />
        <Button
          title="게시"
          color={colors[theme].PINK_500}
          onPress={handlePressSend}
          disabled={!text.trim() || createComment.isPending}
        />
      </View>
    </View>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors[theme].WHITE,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors[theme].GRAY_200,
    },
    replyInfoContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 12,
      backgroundColor: colors[theme].GRAY_100,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors[theme].GRAY_200,
    },
    replyInfoText: {
      color: colors[theme].GRAY_700,
      fontSize: 13,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
    },
    input: {
      flex: 1,
      fontSize: 16,
      marginRight: 10,
    },
  });

export default CommentInput;
