import React from 'react';
import {View, Text, StyleSheet, Pressable, Alert, Image} from 'react-native';
import {Recommendation} from '@/types/domain';
import useThemeStore, {Theme} from '@/store/theme';
import {colors} from '@/constants/colors';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {MainDrawerParamList} from '@/types/navigation';
import useLocationStore from '@/store/location';
import {getDateWithSeparator} from '@/utils/date';

interface RecommendationItemProps {
  item: Recommendation;
}

type Navigation = StackNavigationProp<MainDrawerParamList>;

function RecommendationItem({item}: RecommendationItemProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const navigation = useNavigation<Navigation>();
  const {setMoveLocation, setSelectLocation} = useLocationStore();

  const handlePress = () => {
    if (item.latitude && item.longitude) {
      const location = {
        latitude: item.latitude,
        longitude: item.longitude,
      };
      setMoveLocation(location);
      setSelectLocation(location);
      navigation.navigate('Map', {screen: 'MapHome'});
    } else {
      Alert.alert('알림', '해당 장소의 위치 정보를 찾을 수 없습니다.');
    }
  };

  return (
    <Pressable onPress={handlePress}>
      <View style={styles.itemContainer}>
        {item.imageUrl && (
          <Image
            source={{uri: item.imageUrl}}
            style={styles.itemImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.headerContainer}>
          <Text style={styles.itemName}>{item.name}</Text>
          {item.createdAt && (
            <Text style={styles.itemDate}>
              {getDateWithSeparator(item.createdAt, '/')}
            </Text>
          )}
        </View>
        {item.address && <Text style={styles.itemAddress}>{item.address}</Text>}
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemReason}>💡 추천 이유</Text>
        <Text style={styles.itemReason}>{item.reason}</Text>
      </View>
    </Pressable>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    itemContainer: {
      backgroundColor: colors[theme].GRAY_100,
      padding: 15,
      marginBottom: 15,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors[theme].GRAY_200,
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    itemName: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
      flexShrink: 1,
      marginRight: 10,
    },
    itemDate: {
      fontSize: 12,
      color: colors[theme].GRAY_500,
    },
    itemAddress: {
      fontSize: 13,
      color: colors[theme].GRAY_500,
      marginBottom: 10,
    },
    itemDescription: {
      fontSize: 14,
      lineHeight: 20,
      marginBottom: 10,
      color: colors[theme].GRAY_700,
    },
    itemReason: {
      fontSize: 13,
      fontStyle: 'italic',
      color: colors[theme].GRAY_700,
    },
    itemImage: {
      width: '100%',
      height: 150,
      borderRadius: 5,
      marginBottom: 10,
    },
  });

export default RecommendationItem;
