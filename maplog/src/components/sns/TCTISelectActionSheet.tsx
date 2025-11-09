// src/components/sns/TCTISelectActionSheet.tsx

import React from 'react';
import {ScrollView, Text, StyleSheet, Pressable, View} from 'react-native';
import {ActionSheet} from '../common/ActionSheet';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';

interface TCTISelectActionSheetProps {
  isVisible: boolean;
  hideAction: () => void;
  setTctiFilter: (tcti: string | null) => void;
  currentTctiFilter: string | null;
}

const TCTI_TYPES = [
  'ISPE',
  'ISPR',
  'ISAE',
  'ISAR',
  'ITPE',
  'ITPR',
  'ITAE',
  'ITAR',
  'OSPE',
  'OSPR',
  'OSAE',
  'OSAR',
  'OTPE',
  'OTPR',
  'OTAE',
  'OTAR',
];

function TCTISelectActionSheet({
  isVisible,
  hideAction,
  setTctiFilter,
  currentTctiFilter,
}: TCTISelectActionSheetProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  const handleSelect = (tcti: string) => {
    const newFilter = tcti === currentTctiFilter ? null : tcti;
    setTctiFilter(newFilter);
    hideAction();
  };

  return (
    <ActionSheet
      isVisible={isVisible}
      hideAction={hideAction}
      animationType="fade">
      <ActionSheet.Background>
        <ActionSheet.Container>
          <ActionSheet.Title>여행 스타일 (TCTI) 선택</ActionSheet.Title>
          <ActionSheet.Divider />

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Pressable
              onPress={() => handleSelect(currentTctiFilter || '')}
              style={styles.clearButton}>
              <Text style={styles.clearText}>[필터 해제]</Text>
            </Pressable>

            {TCTI_TYPES.map(tcti => {
              const isActive = tcti === currentTctiFilter;
              return (
                <Pressable
                  key={tcti}
                  onPress={() => handleSelect(tcti)}
                  style={[styles.tctiOption, isActive && styles.tctiActive]}>
                  <Text
                    style={[
                      styles.optionText,
                      isActive && styles.tctiActiveText,
                    ]}>
                    #{tcti}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <ActionSheet.Divider />
          <ActionSheet.Button onPress={hideAction}>닫기</ActionSheet.Button>
        </ActionSheet.Container>
      </ActionSheet.Background>
    </ActionSheet>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    scrollContent: {
      padding: 15,
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      justifyContent: 'center',
    },
    tctiOption: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors[theme].GRAY_300,
    },
    tctiActive: {
      backgroundColor: colors[theme].PINK_700,
      borderColor: colors[theme].PINK_700,
    },
    optionText: {
      fontSize: 16,
      color: colors[theme].BLACK,
    },
    tctiActiveText: {
      color: colors[theme].WHITE,
    },
    clearButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
    },
    clearText: {
      color: colors[theme].GRAY_500,
      fontSize: 16,
      textDecorationLine: 'underline',
    },
  });

export default TCTISelectActionSheet;
