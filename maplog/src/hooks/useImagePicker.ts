import {useState} from 'react';
import {Alert} from 'react-native';
import ImagePicker, {Image} from 'react-native-image-crop-picker';
import Toast from 'react-native-toast-message';

import useMutateImages from '@/hooks/queries/useMutateImages';
import {getFormDataImages} from '@/utils/image';
import {ImageUri} from '@/types/domain';
import usePermission from './usePermission';

interface UseImagePickerProps {
  initialImages: ImageUri[];
  mode?: 'multiple' | 'single';
  onSettled?: () => void;
}

function useImagePicker({
  initialImages,
  mode = 'multiple',
  onSettled,
}: UseImagePickerProps) {
  const {checkAndRequestPermission} = usePermission();
  const uploadImages = useMutateImages();
  const [imageUris, setImageUris] = useState<ImageUri[]>(initialImages);

  const addImageUris = (uris: string[]) => {
    setImageUris(prev => [...prev, ...uris.map(uri => ({uri}))]);
  };

  const deleteImageUri = (uri: string) => {
    const newImageUris = imageUris.filter(image => image.uri !== uri);
    setImageUris(newImageUris);
  };

  const replaceImageUri = (uris: string[]) => {
    if (uris.length > 1) {
      Alert.alert('이미지 개수 초과', '추가 가능한 이미지는 최대 1개입니다.');
      return;
    }

    setImageUris([...uris.map(uri => ({uri}))]);
  };

  const handleChangeImage = async () => {
    const hasPermission = await checkAndRequestPermission('PHOTO');

    if (!hasPermission) {
      return;
    }

    try {
      const images = await ImagePicker.openPicker({
        mediaType: 'photo',
        multiple: mode === 'multiple',
        maxFiles: mode === 'multiple' ? 5 : 1,
        includeBase64: true,
      });

      const imageList = (Array.isArray(images) ? images : [images]) as Image[];
      const formData = getFormDataImages('images', imageList);

      uploadImages.mutate(formData, {
        onSuccess: data =>
          mode === 'multiple' ? addImageUris(data) : replaceImageUri(data),
        onSettled: () => onSettled && onSettled(),
      });
    } catch (error: any) {
      if (error.code !== 'E_PICKER_CANCELLED') {
        Toast.show({
          type: 'error',
          text1: '이미지를 처리하는 도중 오류가 발생했습니다.',
          position: 'bottom',
        });
      }
    }
  };

  return {imageUris, handleChangeImage, delete: deleteImageUri};
}

export default useImagePicker;
