import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";

export function Home() {
  const navigate = useNavigate();
  const [questionCount, setQuestionCount] = useState<number>(questions.length);

  return (
    <div className="container">
      <h1>Квиз: Проверь себя!</h1>
      <p>Выберите количество вопросов и начните игру.</p>
      <div className="count-selector">
        {[3, 5, questions.length].map((num) => (
          <label key={num}>
            <input
              type="radio"
              checked={questionCount === num}
              onChange={() => setQuestionCount(num)}
            />
            {num === questions.length ? `Все (${num})` : `${num} вопросов`}
          </label>
        ))}
      </div>
      <button onClick={() => navigate("/quiz", { state: { questionCount } })}>Начать</button>
    </div>
  );
}