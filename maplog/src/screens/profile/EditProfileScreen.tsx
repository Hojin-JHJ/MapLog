import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Image, Platform, Pressable, StyleSheet, View, Text} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import DropDownPicker from 'react-native-dropdown-picker';
import RadioGroup from 'react-native-radio-buttons-group';
import Toast from 'react-native-toast-message';

import {validateEditProfile} from '@/utils/validation';
import FixedBottomCTA from '@/components/common/FixedBottomCTA';
import InputField from '@/components/common/InputField';
import useAuth from '@/hooks/queries/useAuth';
import useForm from '@/hooks/useForm';
import useImagePicker from '@/hooks/useImagePicker';
import {colors} from '@/constants/colors';
import {baseUrls} from '@/api/axios';
import useThemeStore, {Theme} from '@/store/theme';
import addressData from '@/constants/address.json';
import {StackNavigationProp} from '@react-navigation/stack';
import {ProfileStackParamList, SettingStackParamList} from '@/types/navigation';
import {useNavigation} from '@react-navigation/native';
import CustomButton from '@/components/common/CustomButton';

type Navigation = StackNavigationProp<ProfileStackParamList>;

function EditProfileScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const {auth, profileMutation} = useAuth();
  const navigation = useNavigation<Navigation>();

  const imagePicker = useImagePicker({
    initialImages: auth.imageUri ? [{uri: auth.imageUri}] : [],
    mode: 'single',
  });

  const editProfile = useForm({
    initialValue: {
      nickname: auth.nickname ?? '',
      age: auth.age?.toString() ?? '',
      gender: auth.gender ?? null,
      address: auth.address ?? '',
    },
    validate: validateEditProfile,
  });

  const {initialSi, initialGu, initialGuItems} = useMemo(() => {
    if (!auth.address) {
      return {initialSi: null, initialGu: null, initialGuItems: []};
    }
    const addressParts = auth.address.split(' ');
    const si = addressParts[0] || null;
    const gu = addressParts[1] || null;
    let guItems: {label: string; value: string}[] = [];

    if (si) {
      const cityObject = addressData.data.find(
        item => Object.keys(item)[0] === si,
      );
      if (cityObject) {
        const districts = cityObject[si as keyof typeof cityObject];
        if (districts) {
          guItems = districts.map(district => ({
            label: district,
            value: district,
          }));
        }
      }
    }
    return {initialSi: si, initialGu: gu, initialGuItems: guItems};
  }, [auth.address]);

  const [openSi, setOpenSi] = useState(false);
  const [openGu, setOpenGu] = useState(false);
  const [si, setSi] = useState<string | null>(initialSi);
  const [gu, setGu] = useState<string | null>(initialGu);
  const [guItems, setGuItems] = useState(initialGuItems);
  const isInitialRender = useRef(true);

  const siItems = addressData.data.map(item => {
    const key = Object.keys(item)[0];
    return {label: key, value: key};
  });

  const radioButtons = useMemo(
    () => [
      {id: 'male', label: '남성', value: 'male'},
      {id: 'female', label: '여성', value: 'female'},
    ],
    [],
  );

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }
    if (si) {
      const cityObject = addressData.data.find(
        item => Object.keys(item)[0] === si,
      );
      if (cityObject) {
        const districts = cityObject[si as keyof typeof cityObject];
        if (districts) {
          setGuItems(
            districts.map(district => ({label: district, value: district})),
          );
        }
      }
    } else {
      setGuItems([]);
    }
    setGu(null);
  }, [si]);

  useEffect(() => {
    if (si && gu) {
      editProfile.onChange('address', `${si} ${gu}`);
    } else if (!si && !gu) {
      editProfile.onChange('address', '');
    }
  }, [gu, si]);

  const handlePressTCTI = () => {
    navigation.navigate('TCTI');
  };

  const handleSubmit = () => {
    const age = editProfile.values.age
      ? parseInt(editProfile.values.age, 10)
      : null;
    profileMutation.mutate(
      {...editProfile.values, age, imageUri: imagePicker.imageUris[0]?.uri},
      {
        onSuccess: () =>
          Toast.show({
            type: 'success',
            text1: '프로필이 변경되었습니다.',
            position: 'bottom',
          }),
      },
    );
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.profileContainer}>
          <Pressable
            style={[styles.imageContainer, styles.emptyImageContainer]}
            onPress={imagePicker.handleChangeImage}>
            {imagePicker.imageUris.length === 0 ? (
              <Ionicons
                name="camera-outline"
                size={30}
                color={colors[theme].GRAY_500}
              />
            ) : (
              <Image
                source={{
                  uri: `${
                    Platform.OS === 'ios' ? baseUrls.ios : baseUrls.android
                  }/${imagePicker.imageUris[0]?.uri}`,
                }}
                style={styles.image}
                resizeMode="cover"
              />
            )}
          </Pressable>
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>닉네임</Text>
          <View style={styles.inputWrapper}>
            <InputField
              {...editProfile.getTextInputProps('nickname')}
              error={editProfile.errors.nickname}
              touched={editProfile.touched.nickname}
              placeholder="닉네임을 입력해주세요."
            />
          </View>
        </View>

        <View style={{marginBottom: 5}} />
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>나이</Text>
          <View style={styles.inputWrapper}>
            <InputField
              placeholder="나이를 입력해주세요."
              keyboardType="number-pad"
              touched={editProfile.touched.age}
              error={editProfile.errors.age}
              {...editProfile.getTextInputProps('age')}
            />
          </View>
        </View>

        <View style={styles.space} />
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>성별</Text>
          <View style={styles.inputWrapper}></View>
          <View style={styles.space} />
          <RadioGroup
            radioButtons={radioButtons}
            onPress={selectedId => editProfile.onChange('gender', selectedId)}
            selectedId={editProfile.values.gender ?? undefined}
            layout="row"
          />
        </View>

        <View style={styles.space} />
        <View>
          <Text style={[styles.label, {marginBottom: 10}]}>주소</Text>
          <DropDownPicker
            open={openSi}
            value={si}
            items={siItems}
            setOpen={setOpenSi}
            setValue={setSi}
            placeholder="시/도 선택"
            containerStyle={styles.dropdownContainer}
            zIndex={3000}
            zIndexInverse={1000}
          />
          <DropDownPicker
            open={openGu}
            value={gu}
            items={guItems}
            setOpen={setOpenGu}
            setValue={setGu}
            placeholder="구/군 선택"
            disabled={!si}
            containerStyle={styles.dropdownContainer}
            zIndex={2000}
            zIndexInverse={2000}
          />
        </View>

        <View style={styles.space} />
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>TCTI</Text>
          <View style={[styles.inputWrapper, styles.tctiContentWrapper]}>
            <Text style={styles.tctiResultText}>
              {auth.tcti?.result || '미설정'}
            </Text>
            <CustomButton
              label="검사하기"
              size="small"
              onPress={handlePressTCTI}
              style={styles.tctiButton}
            />
          </View>
        </View>
      </View>
      <FixedBottomCTA label="저장" onPress={handleSubmit} />
    </>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {flex: 1, padding: 20},
    profileContainer: {alignItems: 'center', marginTop: 20, marginBottom: 20},
    imageContainer: {width: 100, height: 100, borderRadius: 50},
    emptyImageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: colors[theme].GRAY_200,
      borderWidth: 1,
      borderRadius: 50,
    },
    image: {width: '100%', height: '100%', borderRadius: 50},
    space: {height: 20},
    dropdownContainer: {
      marginBottom: 10,
    },
    fieldContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    label: {
      color: colors[theme].BLACK,
      width: 70,
      fontWeight: '600',
      fontSize: 16,
    },
    inputWrapper: {
      flex: 1,
    },
    tctiContentWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    tctiResultText: {
      fontSize: 16,
      color: colors[theme].BLACK,
      marginLeft: 20,
    },
    tctiButton: {
      width: 100,
    },
  });

export default EditProfileScreen;
