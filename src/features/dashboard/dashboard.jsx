import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LuQuote, LuCheck, LuX, LuGoal } from "react-icons/lu";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    quizCount: 0,
    correctAnswer: 0,
    wrongAnswer: 0,
    totalQuestions: 0,
  });

  useEffect(() => {
    const statsRaw = localStorage.getItem("quiz_user_stats");
    if (statsRaw) {
      try {
        const saveStats = () => {
          setStats(JSON.parse(statsRaw));
        };

        saveStats();
      } catch (error) {
        console.error("Failed to parse quiz stats", error);
      }
    }
  }, []);

  const totalAnswered = stats.correctAnswer + stats.wrongAnswer;

  const correctPercent =
    totalAnswered > 0
      ? Math.round((stats.correctAnswer / totalAnswered) * 100)
      : 0;

  const wrongPercent =
    totalAnswered > 0
      ? Math.round((stats.wrongAnswer / totalAnswered) * 100)
      : 0;

  return (
    <div className="min-h-screen text-slate-800 bg-transparent antialiased p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between p-6 sm:p-8 gap-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              Halo, Selamat Belajar!
            </h1>
            <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
              Siap untuk menguji ulang wawasan pemrograman dan teknologi
              terbarumu hari ini? Pilih tantanganmu sekarang.
            </p>
          </div>

          <button
            onClick={() => navigate("learn/question")}
            className="w-full md:w-auto text-center text-sm sm:text-base font-bold px-6 py-3.5 rounded-xl bg-primary text-white shadow-lg shadow-blue-500/10 hover:bg-blue-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Mulai Tantangan Kuis
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-3 flex flex-col items-start p-5 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-600 rounded-lg">
              <LuQuote size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Total Kuis
              </span>
              <span className="text-3xl font-black text-slate-950 mt-1">
                {stats.quizCount}
              </span>
            </div>
          </div>

          <div className="space-y-3 flex flex-col items-start p-5 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 rounded-lg bg-opacity-10">
              <LuCheck size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Jawaban Benar
              </span>
              <span className="text-3xl font-black text-emerald-600 mt-1">
                {stats.correctAnswer}
              </span>
            </div>
          </div>

          <div className="space-y-3 flex flex-col items-start p-5 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-600 rounded-lg">
              <LuX size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Jawaban Salah
              </span>
              <span className="text-3xl font-black text-rose-600 mt-1">
                {stats.wrongAnswer}
              </span>
            </div>
          </div>

          <div className="space-y-3 flex flex-col items-start p-5 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors shadow-sm">
            <div className="w-10 h-10 flex items-center justify-center bg-blue-50 text-primary rounded-lg">
              <LuGoal size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Total Soal Dikerjakan
              </span>
              <span className="text-3xl font-black text-primary mt-1">
                {stats.totalQuestions}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6 p-6 bg-white border border-gray-200 lg:col-span-2 rounded-xl shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Grafik Analitik Jawaban
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Rasio perbandingan jawaban benar dan salah dari seluruh kuis
                yang diselesaikan
              </p>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <LuCheck size={16} />
                    Benar ({stats.correctAnswer} Soal)
                  </div>
                  <span className="text-emerald-600 font-bold">
                    {correctPercent}%
                  </span>
                </div>
                <div className="bg-slate-100 rounded-full h-4 overflow-hidden border border-slate-200">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${correctPercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <div className="flex items-center gap-2 text-rose-600">
                    <LuX size={16} />
                    Salah ({stats.wrongAnswer} Soal)
                  </div>
                  <span className="text-rose-600 font-bold">
                    {wrongPercent}%
                  </span>
                </div>
                <div className="bg-slate-100 rounded-full h-4 overflow-hidden border border-slate-200">
                  <div
                    className="bg-rose-500 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${wrongPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 bg-white border border-gray-200 rounded-xl flex flex-col justify-between shadow-sm">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-950">
                Panduan Pengerjaan
              </h3>
              <ul className="text-xs text-slate-500 space-y-2.5 list-disc pl-4 leading-relaxed font-medium">
                <li>
                  Setiap soal akan langsung berganti otomatis ketika salah satu
                  opsi diklik.
                </li>

                <li>
                  Halaman dilarang dimuat ulang secara sengaja kecuali darurat
                  sistem.
                </li>

                <li>
                  Jika timer habis, sistem otomatis menutup pengerjaan dan
                  mengirim jawaban.
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 text-center">
              <span className="text-[10px] sm:text-xs font-bold text-primary bg-blue-50 px-3 py-1.5 rounded-full inline-block tracking-wide">
                API Vendor: Open Trivia Database
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
