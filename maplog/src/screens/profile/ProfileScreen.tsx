import React from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

import useAuth from '@/hooks/queries/useAuth';
import {colors} from '@/constants/colors';
import {ProfileStackParamList} from '@/types/navigation';
import {baseUrls} from '@/api/axios';
import CustomButton from '@/components/common/CustomButton';
import useThemeStore, {Theme} from '@/store/theme';

type Navigation = StackNavigationProp<ProfileStackParamList>;

const TCTI_DISPLAY_MAP = [
  {
    key: 'indoor',
    primaryLabel: '실내형',
    secondaryLabel: '실외형',
    primary: 'I',
    secondary: 'O',
  },
  {
    key: 'solo',
    primaryLabel: '혼자형',
    secondaryLabel: '함께형',
    primary: 'S',
    secondary: 'T',
  },
  {
    key: 'plan',
    primaryLabel: '계획형',
    secondaryLabel: '적응형',
    primary: 'P',
    secondary: 'A',
  },
  {
    key: 'exploration',
    primaryLabel: '탐험형',
    secondaryLabel: '휴식형',
    primary: 'E',
    secondary: 'R',
  },
] as const;

function ProfileScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  const navigation = useNavigation<Navigation>();
  const {auth, isLogin} = useAuth();

  const handlePressTCTI = () => {
    navigation.navigate('TCTI');
  };

  const tctiData = auth.tcti;

  if (!isLogin) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors[theme].BLACK} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={
          auth.imageUri
            ? {
                uri:
                  auth.imageUri.startsWith('http') ||
                  auth.imageUri.startsWith('https')
                    ? auth.imageUri
                    : `${
                        Platform.OS === 'ios' ? baseUrls.ios : baseUrls.android
                      }/${auth.imageUri}`,
              }
            : require('@/assets/default-user.png')
        }
        style={styles.profileImage}
      />
      <Text style={styles.infoText}>닉네임 : {auth.nickname || '미설정'}</Text>

      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>나이 / 성별 : </Text>
          <Text style={styles.infoValueText}>
            {auth.age || '미설정'} /{' '}
            {auth.gender === 'male'
              ? '남성'
              : auth.gender === 'female'
              ? '여성'
              : '미설정'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoText}>주소 : </Text>
          <Text style={styles.infoValueText}>{auth.address || '미설정'}</Text>
        </View>

        <View style={styles.tctiSection}>
          <View style={styles.tctiRowContainer}>
            <Text style={styles.infoText}>TCTI : </Text>
            {auth.tcti ? (
              <Text style={styles.infoText}>{auth.tcti.result}</Text>
            ) : (
              <CustomButton
                label="TCTI 검사하기"
                size="small"
                onPress={handlePressTCTI}
              />
            )}
          </View>

          {tctiData && (
            <View style={styles.tctiDetailContainer}>
              {TCTI_DISPLAY_MAP.map(item => {
                const primaryValue =
                  item.key in tctiData &&
                  typeof tctiData[item.key as keyof typeof tctiData] ===
                    'number'
                    ? (tctiData[item.key as keyof typeof tctiData] as number)
                    : 0;

                const secondaryValue = 100 - primaryValue;

                const primaryKey = item.primary[0].toUpperCase(); // 'I'
                const secondaryKey = item.secondary[0].toUpperCase(); // 'O'

                return (
                  <View key={item.key} style={styles.tctiRow}>
                    <Text style={styles.tctiDetailText}>
                      {/* I (실내형) : N% */}
                      {primaryKey} ({item.primaryLabel}): {primaryValue}%
                    </Text>
                    <Text style={styles.tctiDetailText}> / </Text>
                    <Text style={styles.tctiDetailText}>
                      {/* O (실외형) : N% */}
                      {secondaryKey} ({item.secondaryLabel}): {secondaryValue}%
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors[theme].WHITE,
    },
    container: {
      flex: 1,
      alignItems: 'center',
      marginTop: 50,
      gap: 30,
      backgroundColor: colors[theme].WHITE,
    },
    profileImage: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: colors[theme].GRAY_200,
      borderColor: colors[theme].GRAY_500,
      borderWidth: 1,
    },
    infoContainer: {
      alignItems: 'flex-start',
      gap: 15,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    infoText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors[theme].BLACK,
    },
    infoValueText: {
      fontSize: 18,
      fontWeight: '500',
      color: colors[theme].BLACK,
    },
    tctiSection: {
      gap: 10,
    },
    tctiRowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    tctiDetailContainer: {
      paddingLeft: 20,
      gap: 5,
    },
    tctiRow: {
      flexDirection: 'row',
    },
    tctiDetailText: {
      fontSize: 16,
      fontWeight: '500',
      color: colors[theme].GRAY_700,
    },
  });

export default ProfileScreen;
