import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Text,
  FlatList,
} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {SNSStackParamList} from '@/types/navigation';
import useGetComments from '@/hooks/queries/useGetComments';
import {Comment} from '@/types/domain';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import CommentItem from '@/components/comment/CommentItem';
import CommentInput from '@/components/comment/CommentInput';
import Indicator from '@/components/common/Indicator';
import useGetSNSPost from '@/hooks/queries/useGetSNSPost';
import useAuth from '@/hooks/queries/useAuth';

const HEADER_HEIGHT = 110;

type Props = StackScreenProps<SNSStackParamList, 'CommentModal'>;

function CommentModalScreen({route}: Props) {
  const {postId} = route.params;
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const {
    data: comments,
    isPending: isCommentsPending,
    isError,
  } = useGetComments(postId);
  const {data: post, isPending: isPostPending} = useGetSNSPost(postId);
  const {profile: currentUser} = useAuth();
  const [replyTarget, setReplyTarget] = useState<Comment | null>(null);

  const handleSetReplyTarget = (comment: Comment) => {
    setReplyTarget(comment);
  };

  const handleCancelReply = () => {
    setReplyTarget(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={HEADER_HEIGHT}>
        <View style={styles.listContainer}>
          {isCommentsPending ||
          isPostPending ||
          !post ||
          !currentUser ||
          isError ? (
            <Indicator />
          ) : (
            <FlatList
              data={comments}
              renderItem={({item}) => (
                <CommentItem
                  comment={item}
                  post={post}
                  currentUser={currentUser}
                  onPressReply={handleSetReplyTarget}
                />
              )}
              keyExtractor={item => String(item.id)}
              ListHeaderComponent={
                <Text style={styles.title}>댓글 {comments?.length ?? 0}개</Text>
              }
            />
          )}
        </View>
        <CommentInput
          postId={postId}
          replyTarget={replyTarget}
          onCancelReply={handleCancelReply}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    keyboardAvoidingView: {
      flex: 1,
    },
    listContainer: {
      flex: 1,
      padding: 20,
      backgroundColor: colors[theme].WHITE,
    },
    title: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 15,
      color: colors[theme].BLACK,
    },
  });

export default CommentModalScreen;
