import { useState, useCallback, useRef } from "react";
import { QUESTION } from "./question";

import Questions from "./Questions";
import Summary from "./Summary";

export default function Quiz() {
 const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length ;

  const quizIsComplete = activeQuestionIndex === QUESTION.length;

  const handleSelectAnswer = useCallback(
    function handleSelectAnswer(selectedAnswer) {
      setUserAnswers((prevUserAnsWers) => {
        return [...prevUserAnsWers, selectedAnswer];
      });
      
    },

    []
  );
  const handleSkipAnswer = useCallback(
    () => handleSelectAnswer(null),
    [handleSelectAnswer]
  );
  if (quizIsComplete) {
    return (
      <Summary userAnswers={userAnswers}/>
    );
  }

  return (
    <div className="bg-stone-700 rounded-md mt-5 p-6 shadow-lg max-auto">
      <Questions
        key={activeQuestionIndex}

       index={activeQuestionIndex}
        onSelectAnswer={handleSelectAnswer}
        onSkipAnswer={handleSkipAnswer}
      />
    </div>
  );
}
