import React from 'react';
import {StyleSheet, View} from 'react-native';
import SearchInput from './SearchInput';

interface SearchHeaderProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  placeholder?: string;
}

function SearchHeader({
  value,
  onChangeText,
  onSubmit,
  placeholder,
}: SearchHeaderProps) {
  return (
    <View style={styles.container}>
      <SearchInput
        value={value}
        onChangeText={onChangeText}
        onSubmit={onSubmit}
        placeholder={placeholder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
});

export default SearchHeader;
