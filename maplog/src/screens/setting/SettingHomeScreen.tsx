import React from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import SettingItem from '@/components/setting/SettingItem';
import {colors} from '@/constants/colors';
import useAuth from '@/hooks/queries/useAuth';
import useModal from '@/hooks/useModal';
import DarkModeActionSheet from '@/components/setting/DarkModeActionSheet';
import useThemeStore from '@/store/theme';
import useMutateDeleteUser from '@/hooks/queries/useMutateDeleteUser';
import MarkerSettingAction from '@/components/setting/MarkerSettingAction';

function SettingHomeScreen() {
  const {theme} = useThemeStore();
  const {logoutMutation, auth, getKakaoAccessToken} = useAuth();
  const darkModeAction = useModal();
  const {mutate: deleteUserMutate} = useMutateDeleteUser();
  const markerSettingAction = useModal();

  const handleLogout = async () => {
    let tokenToMutate = '';

    if (auth.loginType === 'kakao') {
      try {
        const kakaoAccessToken = await getKakaoAccessToken();

        if (kakaoAccessToken) {
          tokenToMutate = kakaoAccessToken;
        } else {
          console.warn(
            '카카오 Access Token 획득에 실패했습니다. 로컬 로그아웃만 진행합니다.',
          );
        }
      } catch (error) {
        console.error('카카오 토큰 획득 중 오류 발생:', error);
      }
    }

    logoutMutation.mutate({token: tokenToMutate});
  };

  const handleDeleteUser = () => {
    Alert.alert(
      '회원 탈퇴 확인',
      '정말로 계정을 삭제하시겠습니까?\n 모든 정보가 삭제되며 복구할 수 없습니다.',
      [
        {
          text: '취소',
          style: 'cancel',
        },
        {
          text: '탈퇴',
          style: 'destructive',
          onPress: () => deleteUserMutate(null),
        },
      ],
      {cancelable: true},
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <SettingItem title="다크 모드" onPress={darkModeAction.show} />
        <SettingItem title="마커 설정" onPress={markerSettingAction.show} />
        <SettingItem
          title="로그아웃"
          color={colors[theme].RED_500}
          onPress={handleLogout}
        />

        <View style={styles.space} />
        <SettingItem
          title="회원 탈퇴"
          color={colors[theme].RED_500}
          onPress={handleDeleteUser}
        />

        <DarkModeActionSheet
          isVisible={darkModeAction.isVisible}
          hideAction={darkModeAction.hide}
        />

        <MarkerSettingAction
          isVisible={markerSettingAction.isVisible}
          hideAction={markerSettingAction.hide}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    top: -30,
  },
  space: {
    height: 30,
  },
});

export default SettingHomeScreen;
