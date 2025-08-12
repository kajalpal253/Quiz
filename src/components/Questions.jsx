import QustionTimer from "./QustionTimer";
import Answers from "./Answers";
import { useState } from "react";
import { QUESTION } from "./question";

export default function Questions({
  index,

  onSelectAnswer,
  onSkipAnswer,
}) {
  const [answer, setAnswer] = useState({
    selectedAnswer: "",
    isCorrect: null,
  });

  let timer = 10000;
  if (answer.selectedAnswer) {
    timer = 1000;
  }
  if (answer.isCorrect !== null) {
    timer = 2000;
  }

  function handleSelectAnswer(answer) {
    setAnswer({
      selectedAnswer: answer,
      isCorrect: null,
    });
    setTimeout(() => {
      setAnswer({
        selectedAnswer: answer,
        isCorrect: QUESTION[index].answers[0] === answer,
      });
      setTimeout(() => {
        onSelectAnswer(answer);
      }, 2000);
    }, 1000);
  }
  let answerState = "";
  if (answer.selectedAnswer && answer.isCorrect !== null) {
    answerState = answer.isCorrect ? "correct" : "wrong";
  } else if (answer.selectedAnswer) {
    answerState = "answered";
  }

  return (
    <div className="max-w-3xl w-full">
      <QustionTimer
        key={timer}
        timeout={timer}
        onTimeout={ answer.selectedAnswer==='' ?onSkipAnswer :null}
        mode={answerState}
      />
      <h2 className="text-xl text-center mb-8 font-semibold">
        {QUESTION[index].txt}
      </h2>
      <Answers
        answers={QUESTION[index].answers}
        selectedAnswer={answer.selectedAnswer}
        answerState={answerState}
        onSelectd={handleSelectAnswer}
      />
    </div>
  );
}
