import { useState } from "react";

function App() {
  const question = {
    text: "Which language is used to build React apps?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correctAnswer: "JavaScript",
  };

  const [selected, setSelected] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);

  const checkAnswer = (option) => {
    setSelected(option);
    setIsCorrect(option === question.correctAnswer);
  };

  return (
    <div className="quiz-container">
      <h1>🧠 Quiz App</h1>
      <h2>{question.text}</h2>

      <div className="options">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => checkAnswer(option)}
            disabled={selected !== ""}
            className="option-btn"
          >
            {option}
          </button>
        ))}
      </div>

      {/* Conditional Rendering */}
      {selected && (
        <p className={isCorrect ? "correct" : "wrong"}>
          {isCorrect ? "✅ Correct Answer!" : "❌ Wrong Answer!"}
        </p>
      )}
    </div>
  );
}

export default App;
