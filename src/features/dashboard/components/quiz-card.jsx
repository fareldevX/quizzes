import { useState, useEffect } from "react";
import { LuCheck } from "react-icons/lu";

function QuizCard({ data, onSelectAnswer }) {
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  const decodeHTML = (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };

  useEffect(() => {
    if (!data) return;

    const processAnswer = () => {
      setSelectedOption(null);

      const allOptions = [...data.incorrect_answers, data.correct_answer];

      for (let i = allOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allOptions[i], allOptions[j]] = [allOptions[j], allOptions[i]];
      }

      setShuffledOptions(allOptions);
    };

    processAnswer();
  }, [data]);

  const handleOptionClick = (option) => {
    setSelectedOption(option);

    const isCorrect = option === data.correct_answer;

    setTimeout(() => {
      onSelectAnswer(isCorrect);
    }, 300);
  };

  if (!data) return null;

  return (
    <div className="w-full bg-secondary border border-gray-850 text-white rounded-2xl shadow-xl overflow-hidden">
      <div className="px-6 py-4 bg-slate-900/60 border-b border-gray-800 flex justify-between items-center flex-wrap gap-2">
        <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-2.5 py-1 rounded-md">
          {decodeHTML(data.category)}
        </span>
        <span
          className={`text-xs font-bold uppercase px-2.5 py-1 rounded-md ${
            data.difficulty === "easy"
              ? "bg-emerald-500/10 text-emerald-400"
              : data.difficulty === "medium"
                ? "bg-amber-500/10 text-amber-400"
                : "bg-red-500/10 text-red-400"
          }`}
        >
          {data.difficulty}
        </span>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <h3 className="text-lg sm:text-xl font-bold leading-relaxed text-gray-100">
          {decodeHTML(data.question)}
        </h3>

        <div className="grid grid-cols-1 gap-3.5">
          {shuffledOptions.map((option, index) => {
            const decodedOption = decodeHTML(option);
            const isCurrentSelected = selectedOption === option;

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(option)}
                disabled={selectedOption !== null}
                className={`w-full text-left p-4 rounded-xl font-medium border text-sm sm:text-base transition-all flex items-center justify-between group ${
                  isCurrentSelected
                    ? "bg-primary border-primary text-white shadow-md shadow-blue-500/10"
                    : "bg-slate-900/40 border-gray-800 text-gray-300 hover:border-gray-700 hover:bg-slate-900/80"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                      isCurrentSelected
                        ? "bg-white text-primary"
                        : "bg-gray-800 text-gray-400 group-hover:bg-gray-700"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{decodedOption}</span>
                </div>

                {isCurrentSelected && <LuCheck size={18} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default QuizCard;
