import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';
import {Comment, Post, Profile} from '@/types/domain';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';
import {baseUrls} from '@/api/axios';
import {Platform} from 'react-native';
import useMutateDeleteComment from '@/hooks/queries/useMutateDeleteComment';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import useMutateUpdateComment from '@/hooks/queries/useMutateUpdateComment';

interface CommentItemProps {
  comment: Comment;
  post: Post;
  currentUser: Profile;
  onPressReply: (comment: Comment) => void;
}

function CommentItem({
  comment,
  post,
  currentUser,
  onPressReply,
}: CommentItemProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const updateCommentMutation = useMutateUpdateComment();
  const deleteCommentMutation = useMutateDeleteComment();

  const isCommentAuthor = comment.user?.id === currentUser?.id;
  const isPostAuthor = post.user?.id === currentUser?.id;

  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(comment.content);

  const canEdit = isCommentAuthor;
  const canDelete = isCommentAuthor || isPostAuthor;

  const handlePressReply = () => {
    onPressReply(comment.parent || comment);
  };

  const handleStartEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedContent(comment.content);
  };

  const handleConfirmEdit = () => {
    updateCommentMutation.mutate(
      {
        commentId: comment.id,
        content: editedContent,
        postId: post.id,
      },
      {
        onSuccess: () => {
          setIsEditing(false);
        },
      },
    );
  };

  const handleDelete = () => {
    Alert.alert(
      '댓글 삭제',
      '정말로 이 댓글을 삭제하시겠습니까?',
      [
        {
          text: '취소',
          style: 'cancel',
        },
        {
          text: '삭제',
          onPress: () => {
            deleteCommentMutation.mutate({
              commentId: comment.id,
              postId: post.id,
            });
          },
          style: 'destructive',
        },
      ],
      {cancelable: true},
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.commentContainer}>
        <Image
          style={styles.profileImage}
          source={
            comment.user.imageUri
              ? {
                  uri: `${
                    Platform.OS === 'ios' ? baseUrls.ios : baseUrls.android
                  }/${comment.user.imageUri}`,
                }
              : require('@/assets/default-user.png')
          }
        />
        <View style={styles.contentContainer}>
          <View style={styles.commentHeader}>
            <View style={styles.nicknameAndDate}>
              <Text style={styles.nickname}>{comment.user.nickname}</Text>
              <Text style={styles.dateText}></Text>
            </View>

            <View style={styles.actionsContainer}>
              {isEditing ? (
                <>
                  <Pressable onPress={handleCancelEdit} hitSlop={5}>
                    <FontAwesome6
                      name="xmark"
                      iconStyle="solid"
                      size={14}
                      color="red"
                    />
                  </Pressable>
                  <Pressable onPress={handleConfirmEdit} hitSlop={5}>
                    <FontAwesome6
                      name="check"
                      iconStyle="solid"
                      size={14}
                      color="green"
                    />
                  </Pressable>
                </>
              ) : (
                <>
                  {canEdit && (
                    <Pressable onPress={handleStartEdit} hitSlop={5}>
                      <FontAwesome6
                        name="pencil"
                        iconStyle="solid"
                        size={14}
                        color={colors[theme].GRAY_500}
                      />
                    </Pressable>
                  )}
                  {canDelete && (
                    <Pressable onPress={handleDelete} hitSlop={5}>
                      <FontAwesome6
                        name="xmark"
                        iconStyle="solid"
                        size={14}
                        color="red"
                      />
                    </Pressable>
                  )}
                </>
              )}
            </View>
          </View>
          {isEditing ? (
            <TextInput
              style={styles.textInput}
              value={editedContent}
              onChangeText={setEditedContent}
              multiline
              autoFocus
            />
          ) : (
            <Text style={styles.contentText}>{comment.content}</Text>
          )}

          {!isEditing && (
            <Pressable onPress={handlePressReply}>
              <Text style={styles.replyText}>답글 달기</Text>
            </Pressable>
          )}
        </View>
      </View>

      {comment.children && comment.children.length > 0 && (
        <View style={styles.childrenContainer}>
          {comment.children.map(childComment => (
            <CommentItem
              key={childComment.id}
              comment={childComment}
              onPressReply={onPressReply}
              post={post}
              currentUser={currentUser}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      marginVertical: 10,
    },
    commentContainer: {
      flexDirection: 'row',
      gap: 10,
    },
    profileImage: {
      width: 30,
      height: 30,
      borderRadius: 15,
    },
    contentContainer: {
      flex: 1,
      gap: 5,
    },
    commentHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    nicknameAndDate: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
    },
    nickname: {
      fontWeight: 'bold',
      fontSize: 14,
      color: colors[theme].BLACK,
    },
    dateText: {
      fontSize: 12,
      color: colors[theme].GRAY_500,
    },
    contentText: {
      fontSize: 14,
      color: colors[theme].BLACK,
    },
    replyText: {
      fontSize: 12,
      color: colors[theme].GRAY_700,
      marginTop: 5,
    },
    childrenContainer: {
      marginTop: 15,
      marginLeft: 40,
      borderLeftWidth: 1,
      borderLeftColor: colors[theme].GRAY_200,
      paddingLeft: 10,
    },
    actionsContainer: {
      flexDirection: 'row',
      gap: 15,
      alignItems: 'center',
    },
    actionText: {
      fontSize: 12,
      color: colors[theme].GRAY_500,
    },
    textInput: {
      borderWidth: 1,
      borderColor: colors[theme].GRAY_200,
      borderRadius: 5,
      padding: 10,
      fontSize: 14,
      color: colors[theme].BLACK,
    },
  });

export default CommentItem;
