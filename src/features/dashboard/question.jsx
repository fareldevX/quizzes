import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getQuestions } from "../../lib/service/question";
import QuizCard from "./components/quiz-card";
import { LuTimer, LuArrowRight, LuPartyPopper } from "react-icons/lu";

function Questions() {
  const [questionCurrent, setQuestionCurrent] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [isFinished, setIsFinished] = useState(false);
  const [answersReport, setAnswersReport] = useState({
    correct: 0,
    inCorrect: 0,
    answered: 0,
  });

  const [showResumeModal, setShowResumeModal] = useState(() => {
    return localStorage.getItem("active_quiz_session") !== null;
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchInitialData = async () => {
      const saved = localStorage.getItem("active_quiz_session");
      if (saved) return;

      setIsLoading(true);
      try {
        const res = await getQuestions();
        if (res?.data?.response_code === 0) {
          setQuestions(res.data.results);
        }
      } catch (err) {
        console.error("Failed to get questions", err?.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    if (questions.length === 0 || isFinished || isLoading || showResumeModal)
      return;

    const sessionData = {
      questionCurrent,
      questions,
      timer,
      answersReport,
    };

    localStorage.setItem("active_quiz_session", JSON.stringify(sessionData));
  }, [
    questionCurrent,
    questions,
    timer,
    answersReport,
    isFinished,
    isLoading,
    showResumeModal,
  ]);

  const handleResumeQuiz = () => {
    const saved = localStorage.getItem("active_quiz_session");
    if (saved) {
      const parsed = JSON.parse(saved);
      setQuestions(parsed.questions ?? []);
      setQuestionCurrent(parsed.questionCurrent ?? 0);
      setTimer(parsed.timer ?? 60);
      setAnswersReport(
        parsed.answersReport ?? { correct: 0, inCorrect: 0, answered: 0 },
      );
    }
    setShowResumeModal(false);
  };

  const handleStartFresh = async () => {
    localStorage.removeItem("active_quiz_session");
    setQuestionCurrent(0);
    setTimer(60);
    setAnswersReport({ correct: 0, inCorrect: 0, answered: 0 });
    setQuestions([]);
    setIsFinished(false);
    setShowResumeModal(false);

    setIsLoading(true);
    try {
      const res = await getQuestions();
      if (res?.data?.response_code === 0) {
        setQuestions(res.data.results);
      }
    } catch (err) {
      console.error("Failed to get questions", err?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishQuiz = useCallback(() => {
    const existingStatsRaw = localStorage.getItem("quiz_user_stats");

    let currentStats = {
      quizCount: 0,
      correctAnswer: 0,
      wrongAnswer: 0,
      totalQuestions: 0,
    };

    if (existingStatsRaw) {
      currentStats = JSON.parse(existingStatsRaw);
    }

    setAnswersReport((latestReport) => {
      const updatedStats = {
        quizCount: currentStats.quizCount + 1,
        correctAnswer: currentStats.correctAnswer + latestReport.correct,
        wrongAnswer: currentStats.wrongAnswer + latestReport.inCorrect,
        totalQuestions: currentStats.totalQuestions + latestReport.answered,
      };

      localStorage.setItem("quiz_user_stats", JSON.stringify(updatedStats));
      return latestReport;
    });

    localStorage.removeItem("active_quiz_session");
    setIsFinished(true);
  }, []);

  const handleAnswerSelection = useCallback(
    (isCorrect) => {
      setAnswersReport((prev) => ({
        ...prev,
        answered: prev.answered + 1,
        correct: isCorrect ? prev.correct + 1 : prev.correct,
        inCorrect: !isCorrect ? prev.inCorrect + 1 : prev.inCorrect,
      }));

      if (questionCurrent < questions.length - 1) {
        setQuestionCurrent((prev) => prev + 1);
        setTimer(60);
      } else {
        handleFinishQuiz();
      }
    },
    [questionCurrent, questions.length, handleFinishQuiz],
  );

  useEffect(() => {
    if (isLoading || questions.length === 0 || isFinished || showResumeModal)
      return;

    if (timer === 0) {
      const timeoutId = setTimeout(() => {
        handleFinishQuiz();
      }, 0);
      return () => clearTimeout(timeoutId);
    }

    const intervalId = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [
    timer,
    isLoading,
    questions.length,
    isFinished,
    showResumeModal,
    handleFinishQuiz,
  ]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex flex-col gap-4 items-center justify-center bg-page text-white">
        <svg
          className="animate-spin h-10 w-10 text-secondary"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <span className="font-medium text-secondary">Memuat Soal...</span>
      </div>
    );
  }

  if (isFinished) {
    const totalQuestion = questions.length;
    const finalScore =
      totalQuestion > 0
        ? Math.round((answersReport.correct / totalQuestion) * 100)
        : 0;

    return (
      <div className="h-screen w-full bg-page flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-secondary border border-gray-800 text-white p-8 rounded-2xl shadow-xl text-center space-y-6">
          <div>
            <span className="flex items-center justify-center text-orange-400">
              <LuPartyPopper size={24} />
            </span>
            <h2 className="text-2xl font-extrabold mt-2">Kuis Selesai!</h2>
            <p className="text-gray-400 text-sm mt-1">
              Berikut adalah ringkasan hasil kerja kerasmu
            </p>
          </div>

          <div className="py-6 bg-slate-900/50 rounded-xl border border-gray-800">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Skor Kamu
            </span>
            <p className="text-5xl font-black text-primary mt-1">
              {finalScore}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
              <span className="block text-xs text-emerald-400 font-medium">
                Benar
              </span>
              <span className="text-lg font-bold text-emerald-400">
                {answersReport.correct}
              </span>
            </div>
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
              <span className="block text-xs text-red-400 font-medium">
                Salah
              </span>
              <span className="text-lg font-bold text-red-400">
                {answersReport.inCorrect}
              </span>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl">
              <span className="block text-xs text-blue-400 font-medium">
                Diisi
              </span>
              <span className="text-lg font-bold text-blue-400">
                {answersReport.answered} / {totalQuestion}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            Kembali ke Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (showResumeModal) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-page p-6">
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 font-poppins">
          <div className="bg-white border border-(--border-subtle) p-6 sm:p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-black text-secondary">
                Sesi Kuis Ditemukan!
              </h3>
              <p className="text-sm font-medium text-slate-500 leading-relaxed">
                Kamu memiliki kuis yang belum selesai sebelumnya. Apakah kamu
                ingin melanjutkan progress terakhirmu?
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleStartFresh}
                className="w-full py-3 px-4 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-sm rounded-xl transition cursor-pointer order-2 sm:order-1"
              >
                Mulai dari Awal
              </button>
              <button
                onClick={handleResumeQuiz}
                className="w-full py-3 px-4 bg-primary hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition shadow-lg shadow-blue-500/10 cursor-pointer order-1 sm:order-2"
              >
                Lanjutkan Kuis
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) return null;

  return (
    <div className="h-screen w-full flex flex-col justify-between bg-page p-6 relative">
      <div className="max-w-3xl w-full mx-auto flex justify-between items-center bg-secondary p-4 rounded-xl text-white shadow-sm">
        <div className="text-sm font-semibold">
          Soal <span className="text-primary">{questionCurrent + 1}</span> dari{" "}
          {questions.length}
        </div>
        <div
          className={`flex gap-2 px-3 py-1 rounded-lg text-sm font-bold ${timer <= 10 ? "bg-red-500/20 text-red-500 animate-pulse" : "bg-blue-500/10 text-blue-400"}`}
        >
          <LuTimer size={18} /> {Math.floor(timer / 60)}:
          {(timer % 60).toString().padStart(2, "0")}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-6">
        <div className="max-w-3xl w-full">
          <QuizCard
            data={questions[questionCurrent]}
            onSelectAnswer={handleAnswerSelection}
          />
        </div>
      </div>

      <div className="max-w-3xl w-full mx-auto flex justify-end gap-4">
        <button
          onClick={() => handleAnswerSelection(false)}
          className="flex gap-2 px-6 py-2.5 bg-secondary text-white hover:bg-slate-800 font-semibold rounded-xl text-sm transition cursor-pointer"
        >
          Lewati Soal <LuArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default Questions;
