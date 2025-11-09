import React from 'react';
import {StyleSheet} from 'react-native';
import {ActionSheet} from '../common/ActionSheet';
import useThemeStorage from '@/hooks/useThemeStorage';

interface DarkModeActionSheetProps {
  isVisible: boolean;
  hideAction: () => void;
}

function DarkModeActionSheet({
  isVisible,
  hideAction,
}: DarkModeActionSheetProps) {
  const {theme, isSystem, setMode, setSystem} = useThemeStorage();

  const handlePressLight = () => {
    setMode('light');
    setSystem(false);
    hideAction();
  };

  const handlePressDark = () => {
    setMode('dark');
    setSystem(false);
    hideAction();
  };

  return (
    <ActionSheet isVisible={isVisible} hideAction={hideAction}>
      <ActionSheet.Background>
        <ActionSheet.Container>
          <ActionSheet.Button
            onPress={handlePressLight}
            isChecked={isSystem === false && theme === 'light'}>
            라이트 모드
          </ActionSheet.Button>
          <ActionSheet.Divider />
          <ActionSheet.Button
            onPress={handlePressDark}
            isChecked={isSystem === false && theme === 'dark'}>
            다크 모드
          </ActionSheet.Button>
        </ActionSheet.Container>
        <ActionSheet.Container>
          <ActionSheet.Button onPress={hideAction}>취소</ActionSheet.Button>
        </ActionSheet.Container>
      </ActionSheet.Background>
    </ActionSheet>
  );
}

const styles = StyleSheet.create({});

export default DarkModeActionSheet;
