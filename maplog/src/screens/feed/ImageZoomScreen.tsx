import React from 'react';
import {StackScreenProps} from '@react-navigation/stack';
import {FeedStackParamList} from '@/types/navigation';
import ImageCarousel from '@/components/common/ImageCarousel';
import useGetSNSPost from '@/hooks/queries/useGetSNSPost';

type Props = StackScreenProps<FeedStackParamList, 'ImageZoom'>;

function ImageZoomScreen({route}: Props) {
  const {id, index} = route.params;
  const {data: post} = useGetSNSPost(id);

  return (
    <ImageCarousel
      images={post?.imageUris ?? []}
      pressedIndex={index}
      isFullScreen={true}
    />
  );
}

export default ImageZoomScreen;
