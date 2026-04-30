import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [best, setBest] = useState(0);

  useEffect(() => { setBest(Number(localStorage.getItem("bestScore") || 0)); }, []);

  if (!state) return <div className="container"><h2>Ошибка</h2><button onClick={() => navigate("/")}>Назад</button></div>;

  return (
    <div className="container">
      <h2>Ваш результат: {state.score} из {state.total}</h2>
      <div className="best-score">Рекорд: {best}</div>
      <div className="detailed-results">
        {state.questions.map((q: any, i: number) => (
          <div key={q.id} className={`result-item ${state.userAnswers[i] === q.correctAnswerIndex ? "correct" : "wrong"}`}>
            <p><strong>{q.question}</strong></p>
            <p>Ваш ответ: {state.userAnswers[i] !== null ? q.options[state.userAnswers[i]] : "Нет"}</p>
            <p>Правильно: {q.options[q.correctAnswerIndex]}</p>
          </div>
        ))}
      </div>
      <button onClick={() => navigate("/")}>Новая игра</button>
    </div>
  );
}