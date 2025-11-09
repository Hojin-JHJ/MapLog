import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';

interface SNSInputProps {
  isSNS: boolean;
  onChange: (value: boolean) => void;
}

function SNSInput({isSNS, onChange}: SNSInputProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  const handlePress = () => {
    onChange(!isSNS);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.labelText}>SNS 등록</Text>
      <Pressable onPress={handlePress}>
        <Ionicons
          name={isSNS ? 'checkmark-circle' : 'checkmark-circle-outline'}
          size={22}
          color={isSNS ? colors[theme].PINK_700 : colors[theme].GRAY_500}
        />
      </Pressable>
    </View>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 10,
      paddingHorizontal: 5,
    },
    labelText: {
      color: colors[theme].BLACK,
      fontSize: 16,
    },
  });

export default SNSInput;
