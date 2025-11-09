import {NavigatorScreenParams} from '@react-navigation/native';
import {LatLng} from 'react-native-maps';

export type MapStackParamList = {
  MapHome: undefined;
  AddLocation: {location: LatLng};
  SearchLocation: undefined;
};

export type AuthStackParamList = {
  AuthHome: undefined;
  Login: undefined;
  KakaoLogin: undefined;
  Signup: undefined;
};

export type FeedStackParamList = {
  FeedList: undefined;
  FeedDetail: {id: number};
  FeedFavorite: undefined;
  EditLocation: {id: number};
  ImageZoom: {id?: number; index: number};
};

export type SNSStackParamList = {
  SNSHome: undefined;
  SNSDetail: {id: number};
  SNSUser: {userId: number};
  ImageZoom: {id: number; index: number};
  CommentModal: {postId: number};
};

export type SettingStackParamList = {
  SettingHome: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  TCTI: undefined;
};

export type RecommendationStackParamList = {
  RecommendationHome: undefined;
  GetRecommendation: undefined;
  RecommendationHistory: undefined;
};

export type MainDrawerParamList = {
  Map: NavigatorScreenParams<MapStackParamList>;
  Feed: NavigatorScreenParams<FeedStackParamList>;
  Calendar: undefined;
  SNS: NavigatorScreenParams<SNSStackParamList>;
  Setting: undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList>;
  Recommendation: NavigatorScreenParams<RecommendationStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends MainDrawerParamList {}
  }
}
