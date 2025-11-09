import React, {Suspense} from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import FeedList from '@/components/feed/FeedList';
import Indicator from '@/components/common/Indicator';
import RetryErrorBoundary from '@/components/common/RetryErrorBoundary';
import useSearch from '@/hooks/useSearch';
import SearchHeader from '@/components/common/SearchHeader';

function FeedListScreen() {
  const {inputValue, searchQuery, setInputValue, handleSearch} = useSearch();

  return (
    <SafeAreaView style={styles.container}>
      <RetryErrorBoundary>
        <Suspense fallback={<Indicator size={'large'} />}>
          <SearchHeader
            value={inputValue}
            onChangeText={setInputValue}
            onSubmit={handleSearch}
            placeholder="제목 또는 설명으로 검색해주세요."
          />
          <FeedList searchQuery={searchQuery} />
        </Suspense>
      </RetryErrorBoundary>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default FeedListScreen;
