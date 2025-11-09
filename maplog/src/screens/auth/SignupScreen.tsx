import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import CustomButton from '@/components/common/CustomButton';
import InputField from '@/components/common/InputField';
import useForm from '@/hooks/useForm';
import useAuth from '@/hooks/queries/useAuth';
import {validateSignup} from '@/utils/validation';
import Toast from 'react-native-toast-message';
import {errorMessages} from '@/constants/messages';
import addressData from '@/constants/address.json';
import RadioGroup from 'react-native-radio-buttons-group';
import DropDownPicker from 'react-native-dropdown-picker';

function SignupScreen() {
  const {signupMutation, loginMutation} = useAuth();
  const passwordRef = useRef<TextInput | null>(null);
  const passwordConfirmRef = useRef<TextInput | null>(null);
  const nicknameRef = useRef<TextInput | null>(null);

  const signup = useForm({
    initialValue: {
      email: '',
      password: '',
      passwordConfirm: '',
      nickname: '',
      age: '',
      gender: null,
      address: '',
    },
    validate: validateSignup,
  });

  const disabled =
    !signup.values.email ||
    !signup.values.password ||
    !signup.values.passwordConfirm ||
    !!signup.errors.email ||
    !!signup.errors.password ||
    !!signup.errors.passwordConfirm;

  const [openSi, setOpenSi] = useState(false);
  const [openGu, setOpenGu] = useState(false);
  const [si, setSi] = useState<string | null>(null);
  const [gu, setGu] = useState<string | null>(null);
  const [guItems, setGuItems] = useState<{label: string; value: string}[]>([]);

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
    }
    setGu(null);
  }, [si]);

  useEffect(() => {
    if (si && gu) {
      signup.onChange('address', `${si} ${gu}`);
    } else {
      signup.onChange('address', '');
    }
  }, [gu, si]);

  const handleSubmit = () => {
    const {
      email,
      password,
      nickname,
      age: ageString,
      gender,
      address,
    } = signup.values;

    const age = ageString ? parseInt(ageString, 10) : undefined;

    signupMutation.mutate(
      {email, password, nickname, age, gender, address},
      {
        onSuccess: () => loginMutation.mutate({email, password}),
        onError: error =>
          Toast.show({
            type: 'error',
            text1: error.response?.data.message || errorMessages.UNEXPECT_ERROR,
            position: 'bottom',
          }),
      },
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.inputContainer}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              <Text style={styles.required}>* </Text>이메일
            </Text>
            <View style={styles.inputWrapper}>
              <InputField
                autoFocus
                returnKeyType="next"
                inputMode="email"
                onSubmitEditing={() => passwordRef.current?.focus()}
                touched={signup.touched.email}
                error={signup.errors.email}
                {...signup.getTextInputProps('email')}
              />
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              <Text style={styles.required}>* </Text>비밀번호
            </Text>
            <View style={styles.inputWrapper}>
              <InputField
                ref={passwordRef}
                secureTextEntry
                textContentType="oneTimeCode"
                returnKeyType="next"
                onSubmitEditing={() => passwordConfirmRef.current?.focus()}
                touched={signup.touched.password}
                error={signup.errors.password}
                {...signup.getTextInputProps('password')}
              />
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>
              <Text style={styles.required}>* </Text>확인
            </Text>
            <View style={styles.inputWrapper}>
              <InputField
                ref={passwordConfirmRef}
                secureTextEntry
                onSubmitEditing={handleSubmit}
                touched={signup.touched.passwordConfirm}
                error={signup.errors.passwordConfirm}
                {...signup.getTextInputProps('passwordConfirm')}
              />
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>닉네임</Text>
            <View style={styles.inputWrapper}>
              <InputField
                ref={nicknameRef}
                placeholder="닉네임을 입력해주세요."
                returnKeyType="next"
                touched={signup.touched.nickname}
                error={signup.errors.nickname}
                {...signup.getTextInputProps('nickname')}
              />
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>나이</Text>
            <View style={styles.inputWrapper}>
              <InputField
                placeholder="나이를 입력해주세요."
                keyboardType="number-pad"
                touched={signup.touched.age}
                error={signup.errors.age}
                {...signup.getTextInputProps('age')}
              />
            </View>
          </View>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>성별</Text>
            <View style={styles.inputWrapper}>
              <RadioGroup
                radioButtons={radioButtons}
                onPress={selectedId => signup.onChange('gender', selectedId)}
                selectedId={signup.values.gender ?? undefined}
                layout="row"
              />
            </View>
          </View>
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
        </View>
        <CustomButton
          label="회원가입"
          variant={disabled ? 'outlined' : 'filled'}
          size="large"
          onPress={handleSubmit}
          disabled={disabled}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    margin: 30,
  },
  inputContainer: {
    gap: 15,
    marginBottom: 30,
  },
  dropdownContainer: {
    marginBottom: 10,
  },
  fieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    width: 100,
    fontWeight: '600',
    fontSize: 16,
  },
  inputWrapper: {
    flex: 1,
  },
  required: {
    color: 'red',
  },
});

export default SignupScreen;
