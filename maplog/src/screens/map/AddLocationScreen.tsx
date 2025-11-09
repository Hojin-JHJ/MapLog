import React, {useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {StackScreenProps} from '@react-navigation/stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import DatePicker from 'react-native-date-picker';
import InputField from '@/components/common/InputField';
import CustomButton from '@/components/common/CustomButton';
import MarkerColorInput from '@/components/post/MarkerColorInput';
import ScoreInput from '@/components/post/ScoreInput';
import FixedBottomCTA from '@/components/common/FixedBottomCTA';
import useForm from '@/hooks/useForm';
import useGetAddress from '@/hooks/useGetAddress';
import {colors} from '@/constants/colors';
import {validateAddPost} from '@/utils/validation';
import {getDateWithSeparator} from '@/utils/date';
import {MapStackParamList} from '@/types/navigation';
import ImageInput from '@/components/post/ImageInput';
import useImagePicker from '@/hooks/useImagePicker';
import PreviewImageList from '@/components/common/PreviewImageList';
import useMutateCreatePost from '@/hooks/queries/useMutateCreatePost';
import {useNavigation} from '@react-navigation/native';
import useThemeStore from '@/store/theme';
import SNSInput from '@/components/sns/SNSInput';

type Props = StackScreenProps<MapStackParamList, 'AddLocation'>;

function AddLocationScreen({route}: Props) {
  const {theme} = useThemeStore();
  const {location} = route.params;
  const navigation = useNavigation();
  const inset = useSafeAreaInsets();
  const address = useGetAddress(location);
  const imagePicker = useImagePicker({initialImages: []});
  const postForm = useForm({
    initialValue: {
      title: '',
      description: '',
      date: new Date(),
      color: colors[theme].PINK_400,
      score: 3,
      isSNS: false,
    },
    validate: validateAddPost,
  });
  const [openDate, setOpenDate] = useState(false);
  const createPost = useMutateCreatePost();

  const handleSubmit = () => {
    createPost.mutate(
      {
        address,
        ...location,
        ...postForm.values,
        imageUris: imagePicker.imageUris,
      },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          {paddingBottom: inset.bottom + 100},
        ]}>
        <InputField disabled value={address} />
        <View style={styles.rowContainer}>
          <CustomButton
            variant="outlined"
            label={getDateWithSeparator(postForm.values.date, '. ')}
            onPress={() => setOpenDate(true)}
            style={styles.dateButton}
          />
          <View style={{marginRight: 5}}>
            <SNSInput
              isSNS={postForm.values.isSNS}
              onChange={value => postForm.onChange('isSNS', value)}
            />
          </View>
        </View>
        <InputField
          placeholder="제목을 입력하세요."
          error={postForm.errors.title}
          touched={postForm.touched.title}
          {...postForm.getTextInputProps('title')}
        />
        <InputField
          multiline
          placeholder="기록하고 싶은 내용을 입력하세요. (선택)"
          error={postForm.errors.description}
          touched={postForm.touched.description}
          {...postForm.getTextInputProps('description')}
        />
        <MarkerColorInput
          color={postForm.values.color}
          score={postForm.values.score}
          onChangeColor={value => postForm.onChange('color', value)}
        />
        <ScoreInput
          score={postForm.values.score}
          onChangeScore={value => postForm.onChange('score', value)}
        />
        <DatePicker
          modal
          locale="ko"
          mode="date"
          title={null}
          cancelText="취소"
          confirmText="완료"
          date={postForm.values.date}
          open={openDate}
          onConfirm={date => {
            postForm.onChange('date', date);
            setOpenDate(false);
          }}
          onCancel={() => setOpenDate(false)}
        />
        <View style={{flexDirection: 'row'}}>
          <ImageInput onChange={imagePicker.handleChangeImage} />
          <PreviewImageList
            imageUris={imagePicker.imageUris}
            onDelete={imagePicker.delete}
            showDeleteButton
          />
        </View>
      </ScrollView>
      <FixedBottomCTA label="저장" onPress={handleSubmit} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
    padding: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateButton: {
    width: '65%',
  },
});

export default AddLocationScreen;
