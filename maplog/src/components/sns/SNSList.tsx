import React, {useState} from 'react';
import {FlatList, StyleSheet} from 'react-native';

import useGetInfiniteSNSPosts from '@/hooks/queries/useGetInfiniteSNSPosts';
import SNSItem from './SNSItem';

interface SnsListProps {
  searchQuery: string;
  tctiFilter?: string | null;
}

function SnsList({searchQuery, tctiFilter}: SnsListProps) {
  const {
    data: posts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useGetInfiniteSNSPosts(searchQuery, tctiFilter);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  return (
    <FlatList
      data={posts?.pages.flat()}
      renderItem={({item}) => <SNSItem post={item} />}
      keyExtractor={item => String(item.id)}
      numColumns={2}
      contentContainerStyle={styles.contentContainer}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      onRefresh={handleRefresh}
      refreshing={isRefreshing}
      scrollIndicatorInsets={{right: 1}}
      indicatorStyle="black"
    />
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    padding: 10,
    marginTop: -5,
  },
});

export default SnsList;
