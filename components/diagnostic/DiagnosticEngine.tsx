import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

import AnswerButton from "./AnswerButton";
import QuestionCard from "./QuestionCard";
import ResultCard from "./ResultCard";

import { CRF450R } from "../../data/models/Honda/CRF450R";

const diagnostic = CRF450R.diagnostics.noArranca;

export default function DiagnosticEngine() {
  const [current, setCurrent] = useState(
    diagnostic.firstQuestion
  );

  if (current.startsWith("r")) {
    const result =
      diagnostic.results[
        current as keyof typeof diagnostic.results
      ];

    return (
      <View style={styles.container}>
        <ResultCard
          title={result.title}
          solution={result.solution}
        />

        <AnswerButton
          title="🔄 Comenzar nuevamente"
          onPress={() =>
            setCurrent(diagnostic.firstQuestion)
          }
        />
      </View>
    );
  }

  const question =
    diagnostic.questions[
      current as keyof typeof diagnostic.questions
    ];

  return (
    <View style={styles.container}>
      <QuestionCard question={question.text} />

      <AnswerButton
        title="✅ Sí"
        onPress={() => setCurrent(question.yes)}
      />

      <AnswerButton
        title="❌ No"
        onPress={() => setCurrent(question.no)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
});