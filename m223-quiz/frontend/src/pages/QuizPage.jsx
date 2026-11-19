import { useState, useEffect } from "react";
import { API_URL } from "../api";
import QuestionCard from "../components/QuestionCard";
import QuizResult from "../components/QuizResult";

function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [score, setScore] = useState(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    async function loadQuestions() {
      try {
        const response = await fetch(`${API_URL}/questions`);
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        const data = await response.json();
        setQuestions(data);
      } catch (err) {
        setError(err.message);
      }
      setIsLoading(false);
    }

    loadQuestions();
  }, []);

  const question = questions[index];
  const isFinished = index === questions.length;

  function handleAnswer(isCorrect) {
    if (isCorrect) {
      setScore(score + 1);
    }
  }

  function handleNext() {
    setIndex(index + 1);
  }

  function handleRestart() {
    setIndex(0);
    setScore(0);
  }

  if (isLoading) {
    return <p className="loading">Fragen werden geladen</p>;
  }

  if (error) {
    return (
      <p className="alert alert-error">
        Die Fragen konnten nicht geladen werden: {error}
      </p>
    );
  }

  return (
    <>
      <p className="score">Punkte <b>{score}</b> von {questions.length}</p>

      {isFinished ? (
        <QuizResult
          score={score}
          total={questions.length}
          onRestart={handleRestart}
        />
      ) : (
        <QuestionCard
          key={question.id}
          question={question}
          number={index + 1}
          total={questions.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      )}
    </>
  );
}

export default QuizPage;
