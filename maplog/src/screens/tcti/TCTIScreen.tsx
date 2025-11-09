import React, {useState} from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import {TCTI_QUESTIONS, Dichotomy} from '@/constants/tcti';
import {useNavigation} from '@react-navigation/native';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';
import useTCTI from '@/hooks/queries/useTCTI';
import Ionicons from '@react-native-vector-icons/ionicons';

type Answers = {[key in Dichotomy]: number[]};
const scoreButtons = [1, 2, 3, 4, 5];

function TCTIScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const navigation = useNavigation();
  const tctiMutation = useTCTI();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({
    IO: [],
    ST: [],
    PA: [],
    ER: [],
  });

  const currentQuestion = TCTI_QUESTIONS[currentQuestionIndex];

  const handleSelectAnswer = (score: number) => {
    const newAnswers = {...answers};
    newAnswers[currentQuestion.dichotomy].push(score);
    setAnswers(newAnswers);

    if (currentQuestionIndex < TCTI_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateAndSubmitResults(newAnswers);
    }
  };

  const calculateAndSubmitResults = (finalAnswers: Answers) => {
    const convertToPercentage = (scores: number[]): number => {
      const totalScore = scores.reduce((sum, score) => sum + score, 0);
      const range = 12;
      const relativeScore = totalScore - 3;
      return Math.round((relativeScore / range) * 100);
    };

    const outdoorPercentage = convertToPercentage(finalAnswers.IO);
    const togetherPercentage = convertToPercentage(finalAnswers.ST);
    const adaptablePercentage = convertToPercentage(finalAnswers.PA);
    const explorationPercentage = convertToPercentage(finalAnswers.ER);

    const results = {
      indoor: 100 - outdoorPercentage,
      solo: 100 - togetherPercentage,
      plan: 100 - adaptablePercentage,
      exploration: 100 - explorationPercentage,
    };

    tctiMutation.mutate(results, {
      onSuccess: () => {
        Alert.alert(
          'TCTI 분석 완료',
          '나의 여행 스타일 분석이 완료되었습니다.',
        );
        navigation.goBack();
      },
      onError: () => {
        Alert.alert('오류', '결과 저장에 실패했습니다. 다시 시도해주세요.');
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {currentQuestionIndex + 1} / {TCTI_QUESTIONS.length}
        </Text>
        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${
                  ((currentQuestionIndex + 1) / TCTI_QUESTIONS.length) * 100
                }%`,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
      </View>

      <View style={styles.answerContainer}>
        <Text style={styles.labelText}>{currentQuestion.labelMin}</Text>

        <View style={styles.scoreSelectionWrapper}>
          <View style={styles.arrowContainer}>
            <Ionicons
              name="arrow-up-outline"
              size={20}
              color={colors[theme].GRAY_500}
            />
          </View>

          <View style={styles.scoreButtonContainer}>
            {scoreButtons.map(score => (
              <Pressable
                key={score}
                style={styles.scoreButton}
                onPress={() => handleSelectAnswer(score)}>
                <Text style={styles.scoreButtonText}>{score}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.arrowContainer}>
            <Ionicons
              name="arrow-down-outline"
              size={20}
              color={colors[theme].GRAY_500}
            />
          </View>
        </View>

        <Text style={styles.labelText}>{currentQuestion.labelMax}</Text>
      </View>
    </SafeAreaView>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors[theme].WHITE,
      padding: 20,
    },
    progressContainer: {
      marginBottom: 30,
    },
    progressText: {
      textAlign: 'center',
      fontSize: 16,
      color: colors[theme].GRAY_700,
      marginBottom: 10,
    },
    progressBarBackground: {
      height: 10,
      backgroundColor: colors[theme].GRAY_200,
      borderRadius: 5,
    },
    progressBar: {
      height: '100%',
      backgroundColor: colors[theme].PINK_700,
      borderRadius: 5,
    },
    questionContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 30,
    },
    questionText: {
      fontSize: 22,
      fontWeight: 'bold',
      textAlign: 'center',
      lineHeight: 32,
      color: colors[theme].BLACK,
    },
    answerContainer: {
      gap: 15,
      marginBottom: 150,
    },
    scoreSelectionWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    scoreButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 15,
      alignItems: 'center',
      paddingVertical: 10,
    },
    scoreButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: colors[theme].GRAY_300,
      justifyContent: 'center',
      alignItems: 'center',
    },
    scoreButtonText: {
      fontSize: 18,
      fontWeight: '600',
      color: colors[theme].BLACK,
    },
    labelText: {
      fontSize: 16,
      textAlign: 'center',
      lineHeight: 24,
      color: colors[theme].GRAY_700,
    },
    arrowContainer: {
      width: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default TCTIScreen;
