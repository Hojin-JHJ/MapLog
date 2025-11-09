import React, {useState, useMemo} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import {ActionSheet} from '../common/ActionSheet';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';
import useAuth from '@/hooks/queries/useAuth';
import useMutateUpdateMarkerCategory, {
  MarkerColor,
} from '@/hooks/queries/useMutateUpdateMarkerCategory';
import Toast from 'react-native-toast-message';
import {MARKER_CONFIG} from '@/constants/marker';

type ConfigKey = keyof typeof MARKER_CONFIG;
type CategoryUpdate = Record<ConfigKey, string>;

interface MarkerSettingActionProps {
  isVisible: boolean;
  hideAction: () => void;
}

const getThemeColorValue = (theme: Theme, key: string): string => {
  const themeColors = colors[theme] as Record<string, string>;
  return themeColors[key] || '#cccccc';
};

function MarkerSettingAction({
  isVisible,
  hideAction,
}: MarkerSettingActionProps) {
  const {theme} = useThemeStore();
  const {auth} = useAuth();
  const styles = styling(theme);
  const updateCategoryMutation = useMutateUpdateMarkerCategory();

  const initialCategoryNames = useMemo(() => {
    return Object.keys(MARKER_CONFIG).reduce((acc, key) => {
      const colorKey = key as ConfigKey;
      const storedValue = (auth as any)[colorKey];

      acc[colorKey] =
        storedValue && storedValue.trim().length > 0
          ? storedValue
          : MARKER_CONFIG[colorKey].defaultName;
      return acc;
    }, {} as CategoryUpdate);
  }, [auth]);

  const [categoryNames, setCategoryNames] =
    useState<CategoryUpdate>(initialCategoryNames);

  const handleChangeText = (key: ConfigKey, text: string) => {
    setCategoryNames(prev => ({...prev, [key]: text}));
  };

  const handleSave = () => {
    const categoryUpdateData: Record<MarkerColor, string> = Object.entries(
      categoryNames,
    ).reduce((acc, [key, value]) => {
      const colorKey = key as ConfigKey;
      acc[key as MarkerColor] =
        value.trim() || MARKER_CONFIG[colorKey].defaultName;
      return acc;
    }, {} as Record<MarkerColor, string>);

    if (Object.values(categoryUpdateData).every(name => !name.trim())) {
      Alert.alert('경고', '최소한 하나 이상의 카테고리를 설정해야 합니다.');
      return;
    }

    updateCategoryMutation.mutate(categoryUpdateData, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: '마커 설정이 저장되었습니다.',
          position: 'bottom',
        });
        hideAction();
      },
      onError: error => {
        Toast.show({
          type: 'error',
          text1: '저장에 실패했습니다. (서버 오류)',
          position: 'bottom',
        });
        console.error('Marker Category Update Error:', error);
      },
    });
  };

  return (
    <ActionSheet
      isVisible={isVisible}
      hideAction={hideAction}
      animationType="fade">
      <ActionSheet.Background>
        <ActionSheet.Container>
          <ActionSheet.Title>마커 이름 설정</ActionSheet.Title>
          <ActionSheet.Divider />

          <ScrollView contentContainerStyle={styles.scrollContent}>
            {Object.entries(MARKER_CONFIG).map(([key, config]) => {
              const colorKey = key as ConfigKey;
              const colorName = config.colorKey;

              const markerColorValue = getThemeColorValue(theme, colorName);

              return (
                <View key={key} style={styles.inputRow}>
                  <View
                    style={[
                      styles.marker,
                      {
                        backgroundColor: markerColorValue,
                      },
                    ]}
                  />

                  <Text style={styles.markerLabelText}>{config.label}</Text>

                  <TextInput
                    style={[
                      styles.input,
                      {
                        color: colors[theme].BLACK,
                        borderColor: colors[theme].GRAY_200,
                      },
                    ]}
                    value={categoryNames[colorKey]}
                    onChangeText={text => handleChangeText(colorKey, text)}
                    placeholder="새 이름 입력"
                    placeholderTextColor={colors[theme].GRAY_500}
                    maxLength={15}
                  />
                </View>
              );
            })}
          </ScrollView>

          <ActionSheet.Divider />
          <ActionSheet.Button
            onPress={handleSave}
            disabled={updateCategoryMutation.isPending}>
            {updateCategoryMutation.isPending ? '저장 중...' : '설정 저장'}
          </ActionSheet.Button>
        </ActionSheet.Container>
      </ActionSheet.Background>
    </ActionSheet>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    scrollContent: {
      paddingHorizontal: 20,
      paddingVertical: 10,
      gap: 15,
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
    },
    marker: {
      width: 25,
      height: 25,
      borderRadius: 25,
    },
    markerLabelText: {
      width: 60,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    input: {
      flex: 1,
      height: 40,
      borderWidth: 1,
      borderRadius: 5,
      paddingHorizontal: 10,
      fontSize: 16,
    },
  });

export default MarkerSettingAction;
