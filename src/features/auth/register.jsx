import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SHA256 from "crypto-js/sha256";
import { LuArrowLeft, LuBadgeAlert } from "react-icons/lu";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const savedAccountRaw = localStorage.getItem("registered_user_account");
    const savedAccount = JSON.parse(savedAccountRaw);
    setTimeout(() => {
      if (!email || !password) {
        setError("Email dan password wajib diisi!");
        setIsLoading(false);
        return;
      }

      if (password.length < 6) {
        setError("Password harus terdiri dari 6 karakter!");
        setIsLoading(false);
        return;
      }

      if (savedAccount) {
        if (savedAccount.email === email) {
          setError("Email sudah terdaftar!");
          setIsLoading(false);
          return;
        }
      }

      const hashedPassword = SHA256(password).toString();

      const userData = {
        email,
        token: hashedPassword,
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem("registered_user_account", JSON.stringify(userData));

      setIsLoading(false);
      setEmail("");
      setPassword("");
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-page text-secondary font-sans antialiased flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-60" />

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 z-10 relative">
        <button
          onClick={() => navigate("/login")}
          className="absolute top-6 left-6 text-gray-400 hover:text-secondary transition flex items-center gap-1 text-sm font-medium cursor-pointer"
        >
          <LuArrowLeft size={18} /> Masuk
        </button>

        <div className="text-center mt-6 mb-8">
          <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center font-bold text-xl mx-auto shadow-md shadow-blue-500/20 mb-3">
            Q
          </div>
          <h2 className="text-2xl font-extrabold text-secondary">
            Buat Akun Pribadi Kamu!
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Daftar untuk memulai tantangan kuis kamu
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium flex items-center gap-2">
            <LuBadgeAlert size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-blue-500/20 outline-none transition font-medium text-sm"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-gray-700">
                Password
              </label>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-blue-500/20 outline-none transition font-medium text-sm"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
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
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Memproses...
              </>
            ) : (
              "Daftar"
            )}
          </button>
        </form>

        <div className="text-center mt-6 text-xs text-gray-400">
          <p>Gunakan email bebas & password minimal 6 karakter untuk masuk.</p>
        </div>
      </div>
    </div>
  );
}

export default Register;
