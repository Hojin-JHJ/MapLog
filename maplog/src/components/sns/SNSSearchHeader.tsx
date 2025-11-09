import React from 'react';
import {StyleSheet, View} from 'react-native';
import SNSSearchInput from './SNSSearchInput';

interface SNSSearchHeaderProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  onPressTCTI: () => void;
  tctiFilter: string | null;
  placeholder?: string;
}

function SNSSearchHeader({
  value,
  onChangeText,
  onSubmit,
  onPressTCTI,
  tctiFilter,
  placeholder,
}: SNSSearchHeaderProps) {
  return (
    <View style={styles.container}>
      <SNSSearchInput
        value={value}
        onChangeText={onChangeText}
        onSubmit={onSubmit}
        placeholder={placeholder}
        onPressTCTI={onPressTCTI}
        tctiFilter={tctiFilter}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
});

export default SNSSearchHeader;
