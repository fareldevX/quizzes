import { useNavigate } from "react-router-dom";
import { LuGoal, LuSave, LuChartBar, LuRocket } from "react-icons/lu";

function LandingPage() {
  const navigate = useNavigate();
  const userSessionRaw = localStorage.getItem("quiz_user_session");

  return (
    <div className="min-h-screen bg-page text-secondary font-poppins antialiased selection:bg-blue-500/10 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-140 h-140 rounded-full bg-blue-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-5%] w-120 h-120 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] right-[15%] w-72 h-72 rounded-full bg-purple-400/5 blur-2xl pointer-events-none" />

      <section className="pt-44 pb-28 px-6 max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-100 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-8 shadow-xs">
          <LuRocket size={14} className="text-danger" />
          Tersedia beberapa tipe kuis
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-secondary leading-[1.1] tracking-tight max-w-4xl">
          Uji Kemampuanmu dengan{" "}
          <span className="text-primary bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text">
            Kuis Interaktif
          </span>
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-slate-500 max-w-2xl mt-8 leading-relaxed font-medium">
          Asah pengetahuanmu menggunakan soal-soal berkualitas tinggi langsung
          dari OpenDB API. Dilengkapi fitur timer real-time dan sistem otomatis
          simpan progres.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={() =>
              userSessionRaw ? navigate("/dashboard") : navigate("/login")
            }
            className="w-full sm:w-auto bg-primary hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all cursor-pointer text-center whitespace-nowrap"
          >
            Mulai Sekarang — Gratis
          </button>
          <a
            href="#features"
            className="w-full sm:w-auto text-center font-bold px-8 py-4 rounded-xl text-slate-600 hover:text-secondary hover:bg-slate-100/80 transition-all cursor-pointer border border-slate-200/60 bg-white/40 backdrop-blur-xs"
          >
            Pelajari Fitur
          </a>
        </div>
      </section>

      <section
        id="features"
        className="bg-white/80 backdrop-blur-md py-24 border-t border-b border-(--border-subtle) relative z-10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-4xl font-black text-secondary tracking-tight">
              Fitur Utama Aplikasi
            </h2>
            <p className="text-slate-400 mt-3 font-medium text-sm sm:text-base">
              Dibuat khusus untuk memenuhi kriteria standarisasi industri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            <div className="p-8 rounded-2xl bg-page border border-(--border-subtle) hover:border-slate-300 transition-all duration-300 shadow-xs">
              <div className="w-12 h-12 bg-blue-50 border border-blue-100 text-primary rounded-xl flex items-center justify-center text-xl mb-6 shadow-xs">
                <LuGoal size={20} />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-secondary">
                Satu Halaman Satu Soal
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Fokus penuh saat mengerjakan soal. Sistem akan mendeteksi
                pilihanmu dan otomatis berpindah ke soal berikutnya secara
                instan.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-page border border-(--border-subtle) hover:border-slate-300 transition-all duration-300 shadow-xs">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 text-success rounded-xl flex items-center justify-center text-xl mb-6 shadow-xs">
                <LuSave size={20} />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-secondary">
                Mekanisme Resume Kuis
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Tidak perlu takut browser tidak sengaja tertutup. Progress kuis
                kamu tersimpan aman di{" "}
                <code className="bg-slate-200/70 text-slate-700 px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                  localStorage
                </code>
                .
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-page border border-(--border-subtle) hover:border-slate-300 transition-all duration-300 shadow-xs">
              <div className="w-12 h-12 bg-purple-50 border border-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-xl mb-6 shadow-xs">
                <LuChartBar size={20} />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-secondary">
                Statistik Akurat
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Pantau perkembangan hasil belajarmu langsung dari dashboard
                analitik dengan visual ringkasan jawaban yang jelas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="py-24 max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl font-black text-secondary tracking-tight">
            Cara Kerja Aplikasi
          </h2>
          <p className="text-slate-400 mt-3 font-medium text-sm sm:text-base">
            Sistematis, ringkas, dan mudah dipahami dalam 3 langkah gampang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="text-center space-y-4 group">
            <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center mx-auto font-black text-lg shadow-md transition-transform duration-300 group-hover:scale-110">
              1
            </div>
            <h3 className="text-lg font-extrabold text-secondary">
              Autentikasi Akun
            </h3>
            <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed font-medium">
              Lakukan login sederhana untuk membuat session pengguna aktif kamu.
            </p>
          </div>

          <div className="text-center space-y-4 group">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto font-black text-lg shadow-md transition-transform duration-300 group-hover:scale-110">
              2
            </div>
            <h3 className="text-lg font-extrabold text-secondary">
              Pilih & Kerjakan Kuis
            </h3>
            <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed font-medium">
              Masuk ke halaman kuis dengan timer berjalan. Jawab soal satu per
              satu.
            </p>
          </div>

          <div className="text-center space-y-4 group">
            <div className="w-12 h-12 bg-success text-white rounded-full flex items-center justify-center mx-auto font-black text-lg shadow-md transition-transform duration-300 group-hover:scale-110">
              3
            </div>
            <h3 className="text-lg font-extrabold text-secondary">
              Evaluasi Hasil
            </h3>
            <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed font-medium">
              Sistem langsung menghitung jumlah jawaban benar dan salah setelah
              selesai.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
