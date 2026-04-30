import { Question } from "../types/Question";

interface Props {
  question: Question;
  selectedOption: number | null;
  onOptionChange: (index: number) => void;
}

export function QuestionCard({ question, selectedOption, onOptionChange }: Props) {
  return (
    <div className="question-card">
      <h3>{question.question}</h3>
      <div className="options-list">
        {question.options.map((option, index) => (
          <label key={index} className={`option ${selectedOption === index ? "selected" : ""}`}>
            <input
              type="radio"
              name={`question-${question.id}`}
              checked={selectedOption === index}
              onChange={() => onOptionChange(index)}
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}