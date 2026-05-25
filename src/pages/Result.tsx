import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useMemo, useCallback } from "react";
import type { Question } from "../types/Question";

export function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [bestScore, setBestScore] = useState<number>(0);

  useEffect(() => {
    const saved = localStorage.getItem("bestScore");
    if (saved) {
      setBestScore(parseInt(saved));
    }
  }, []);

  const handleResetBest = useCallback(() => {
    localStorage.removeItem("bestScore");
    setBestScore(0);
  }, []); // Пустой массив зависимостей, как в критериях

  if (!location.state) {
    return (
      <div className="container">
        <h2>Результат не найден</h2>
        <button onClick={() => navigate("/")}>На главную</button>
      </div>
    );
  }

  const { score, total, questions, userAnswers } = location.state as {
    score: number;
    total: number;
    questions: Question[];
    userAnswers: (number | null)[];
  };

  const memoizedQuestions = useMemo(() => {
    return questions.map((q, idx) => {
      const userAnsIndex = userAnswers[idx];
      return {
        ...q,
        userAnsText: userAnsIndex !== null ? q.options[userAnsIndex] : "Не отвечен",
        isCorrect: userAnsIndex === q.correctAnswerIndex,
      };
    });
  }, [questions, userAnswers]); // перевычисляется только при изменении вопросов или ответов пользователя

  return (
    <div className="container">
      <h2>Результат</h2>
      <p>Вы ответили правильно на</p>
      <div className="score">{score} из {total}</div>
      <div className="best-score">Лучший результат: {bestScore}</div>
      
      {/* Кнопка сброса рекорда, использующая стабильную функцию */}
      <div style={{ marginBottom: "20px" }}>
        <button className="secondary" onClick={handleResetBest}>Сбросить рекорд</button>
      </div>

      {/* использование мемоизированных данных в JSX */}
      <div className="detailed-results">
        {memoizedQuestions.map((q, idx) => (
          <div
            key={q.id}
            className={`result-item ${q.isCorrect ? "correct" : "wrong"}`}
          >
            <p>
              <strong>
                {idx + 1}. {q.question}
              </strong>
            </p>
            <p>Ваш ответ: {q.userAnsText}</p>
            <p>Правильный ответ: {q.options[q.correctAnswerIndex]}</p>
          </div>
        ))}
      </div>
      
      <button onClick={() => navigate("/")}>Новая викторина</button>
    </div>
  );
}