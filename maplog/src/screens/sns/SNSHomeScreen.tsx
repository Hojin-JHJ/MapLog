import React, {Suspense} from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import SNSList from '@/components/sns/SNSList';
import Indicator from '@/components/common/Indicator';
import RetryErrorBoundary from '@/components/common/RetryErrorBoundary';
import useSearch from '@/hooks/useSearch';
import useModal from '@/hooks/useModal';
import SNSSearchHeader from '@/components/sns/SNSSearchHeader';
import TCTISelectActionSheet from '@/components/sns/TCTISelectActionSheet';

function SNSHomeScreen() {
  const {
    inputValue,
    searchQuery,
    setInputValue,
    handleSearch,
    tctiFilter,
    setTctiFilter,
  } = useSearch();

  const tctiSelectAction = useModal();

  return (
    <SafeAreaView style={styles.container}>
      <RetryErrorBoundary>
        <Suspense fallback={<Indicator size={'large'} />}>
          <SNSSearchHeader
            value={inputValue}
            onChangeText={setInputValue}
            onSubmit={handleSearch}
            onPressTCTI={tctiSelectAction.show}
            tctiFilter={tctiFilter}
            placeholder="닉네임 또는 제목으로 검색하세요."
          />
          <SNSList searchQuery={searchQuery} tctiFilter={tctiFilter} />
        </Suspense>
      </RetryErrorBoundary>

      <TCTISelectActionSheet
        isVisible={tctiSelectAction.isVisible}
        hideAction={tctiSelectAction.hide}
        setTctiFilter={setTctiFilter}
        currentTctiFilter={tctiFilter}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SNSHomeScreen;
