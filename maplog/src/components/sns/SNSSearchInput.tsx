import React from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  Text,
  Pressable,
} from 'react-native';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';

interface SNSSearchInputProps extends TextInputProps {
  onSubmit: () => void;
  onPressTCTI: () => void;
  tctiFilter: string | null;
}

function SNSSearchInput({
  onSubmit,
  onPressTCTI,
  tctiFilter,
  ...props
}: SNSSearchInputProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onPressTCTI}
        style={[styles.tctiButton, tctiFilter && styles.tctiActive]}>
        <Text style={[styles.tctiText, tctiFilter && styles.tctiActiveText]}>
          #{tctiFilter || 'TCTI'}
        </Text>
      </Pressable>

      <View style={styles.divider} />

      <TextInput
        style={styles.input}
        autoCapitalize="none"
        placeholderTextColor={colors[theme].GRAY_500}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        {...props}
      />

      <TouchableOpacity onPress={onSubmit}>
        <FontAwesome6
          name="magnifying-glass"
          iconStyle="solid"
          size={20}
          color={colors[theme].BLACK}
        />
      </TouchableOpacity>
    </View>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors[theme].GRAY_200,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 5,
    },
    input: {
      flex: 1,
      fontSize: 16,
      paddingVertical: 0,
      paddingLeft: 10,
      color: colors[theme].BLACK,
      height: 40,
    },
    tctiButton: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: colors[theme].GRAY_100,
      marginLeft: 5,
    },
    tctiActive: {
      backgroundColor: colors[theme].PINK_700,
    },
    tctiText: {
      fontSize: 14,
      color: colors[theme].GRAY_700,
      fontWeight: 'bold',
    },
    tctiActiveText: {
      color: colors[theme].WHITE,
    },
    divider: {
      width: 1,
      height: 20,
      backgroundColor: colors[theme].GRAY_300,
      marginHorizontal: 10,
    },
  });

export default SNSSearchInput;
