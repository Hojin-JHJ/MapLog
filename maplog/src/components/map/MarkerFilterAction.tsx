import React, {useMemo, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ActionSheet} from '../common/ActionSheet';
import {colors} from '@/constants/colors';
import useFilterStore from '@/store/filter';
import useThemeStore, {Theme} from '@/store/theme';
import {MARKER_CONFIG} from '@/constants/marker';
import useAuth from '@/hooks/queries/useAuth';

interface MarkerFilterActionProps {
  isVisible: boolean;
  hideAction: () => void;
}

const getThemeColorValue = (theme: Theme, key: string): string => {
  const themeColors = colors[theme] as Record<string, string>;
  return themeColors[key] || '#cccccc';
};

type ConfigKey = keyof typeof MARKER_CONFIG;

function MarkerFilterAction({isVisible, hideAction}: MarkerFilterActionProps) {
  const {theme} = useThemeStore();
  const {auth} = useAuth();
  const [filterCondition, setFilterCondition] = useState('색상');
  const {filters, setFilters} = useFilterStore();

  const handleFilter = (name: string) => {
    setFilters({...filters, [name]: !filters[name]});
  };

  const markerDisplayData = useMemo(() => {
    const dbKeys: ConfigKey[] = ['red', 'yellow', 'blue', 'green', 'purple'];

    return dbKeys.map(dbKey => {
      const config = MARKER_CONFIG[dbKey];
      const customName = (auth as any)[dbKey];
      const themeColorValue = getThemeColorValue(theme, config.colorKey);

      return {
        filterKey: themeColorValue,
        colorValue: themeColorValue,
        displayName:
          customName && customName.trim().length > 0
            ? customName
            : config.defaultName,
      };
    });
  }, [auth, theme]);

  return (
    <ActionSheet
      isVisible={isVisible}
      hideAction={hideAction}
      animationType="fade">
      <ActionSheet.Background>
        <ActionSheet.Container>
          <ActionSheet.Title>마커 필터링</ActionSheet.Title>
          <ActionSheet.Divider />
          <View style={styles.filterContainer}>
            {['색상', '평점'].map(condition => (
              <ActionSheet.Filter
                key={condition}
                isSelected={filterCondition === condition}
                onPress={() => setFilterCondition(condition)}>
                {condition}
              </ActionSheet.Filter>
            ))}
          </View>
          <ActionSheet.Divider />
          {filterCondition === '색상' && (
            <>
              {markerDisplayData.map(marker => (
                <ActionSheet.CheckBox
                  key={marker.filterKey}
                  isChecked={filters[marker.filterKey]}
                  onPress={() => handleFilter(marker.filterKey)}
                  icon={
                    <View style={styles.markerContainer}>
                      <View
                        style={[
                          styles.marker,
                          {backgroundColor: marker.colorValue},
                        ]}
                      />
                      <Text style={styles.markerNameText}>
                        {marker.displayName}
                      </Text>
                    </View>
                  }
                />
              ))}
            </>
          )}
          {filterCondition === '평점' && (
            <>
              {['1', '2', '3', '4', '5'].map(score => (
                <ActionSheet.CheckBox
                  key={score}
                  isChecked={filters[score]}
                  onPress={() => handleFilter(score)}>
                  {score}점
                </ActionSheet.CheckBox>
              ))}
            </>
          )}
          <ActionSheet.Divider />
          <ActionSheet.Button onPress={hideAction}>완료</ActionSheet.Button>
        </ActionSheet.Container>
      </ActionSheet.Background>
    </ActionSheet>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-around',
  },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 20,
  },
  markerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 5,
  },
  markerNameText: {
    fontSize: 16,
    color: colors.light.BLACK,
  },
});

export default MarkerFilterAction;
