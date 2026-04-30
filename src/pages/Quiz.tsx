import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { questions as allQuestions } from "../data/questions";
import { QuestionCard } from "../components/QuestionCard";

export function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();
  const { questionCount } = (location.state as { questionCount?: number }) || {};
  const count = questionCount ?? allQuestions.length;
  const [quizQuestions] = useState(() => allQuestions.slice(0, count));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));

  const handleNext = () => {
    if (selectedOptions[currentIndex] === null) return alert("Выберите ответ!");
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finish();
    }
  };

  const finish = () => {
    const score = selectedOptions.reduce((acc, sel, i) => acc + (sel === quizQuestions[i].correctAnswerIndex ? 1 : 0), 0);
    const best = Math.max(score, Number(localStorage.getItem("bestScore") || 0));
    localStorage.setItem("bestScore", best.toString());
    navigate("/result", { state: { score, total: quizQuestions.length, questions: quizQuestions, userAnswers: selectedOptions } });
  };

  return (
    <div className="container">
      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${((currentIndex + 1) / quizQuestions.length) * 100}%` }}></div>
      </div>
      <div className="progress">Вопрос {currentIndex + 1} из {quizQuestions.length}</div>
      <QuestionCard
        question={quizQuestions[currentIndex]}
        selectedOption={selectedOptions[currentIndex]}
        onOptionChange={(idx) => {
          const newAns = [...selectedOptions];
          newAns[currentIndex] = idx;
          setSelectedOptions(newAns);
        }}
      />
      <div className="controls">
        <button className="secondary" onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}>Назад</button>
        <button onClick={handleNext}>{currentIndex === quizQuestions.length - 1 ? "Завершить" : "Далее"}</button>
      </div>
    </div>
  );
}