import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import loginBgImage from "../../assets/images/loginbg.png";
import { LoginUser } from "../../services/login.service";
import { GetInternalUserData } from "../../services/user.service";
import DentalLoadingSpinner from "../../modules/loading/loading.module";
import { secureStorage } from "../../services/securestorage.service";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const payload = { email, password };

    try {
      setIsLoading(true);

      const data = await LoginUser(payload);
      secureStorage.set("localId", data.user.localId);

      const userData = await GetInternalUserData({
        id: data.user.localId,
      });

      secureStorage.set("account", JSON.stringify(userData));
      secureStorage.set("accountId", JSON.stringify(userData.id));

      if (userData?.incomplete) {
        setIsLoading(false);
        return navigate("/register");
      }

      setIsLoading(false);
      navigate("/");
    } catch (error: any) {
      setIsLoading(false);
      setError("Invalid username/password");
    }
  };

  const inputBaseClass =
    "w-full rounded-xl px-5 py-3 text-lg focus:outline-none transition duration-200";

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
      {isLoading && <DentalLoadingSpinner show={isLoading} />}

      <div
        className="absolute md:left-0 md:bottom-0 md:h-full md:w-1/2 sm:w-1/8 w-full h-1/2 bg-cover bg-center opacity-90 transition-all duration-500"
        style={{ backgroundImage: `url(${loginBgImage})` }}
      />

      <div className="absolute left-0 top-0 h-full w-full md:w-1/2 bg-gradient-to-r from-white/70 to-transparent" />

      <div className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 md:p-10 w-11/12 md:w-full max-w-lg border border-gray-200 mt-auto md:mt-0 mb-8 md:mb-0">
        <h1 className="text-3xl font-extrabold text-blue-700 text-center mb-2">
          Dental CliniQueue
        </h1>
        <p className="text-gray-600 text-center mb-8 text-lg">
          Internal Access – Authorized Staff Only
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${inputBaseClass} ${error
                  ? "border-2 border-red-500 ring-2 ring-red-300"
                  : "border border-gray-300 focus:ring-2 focus:ring-blue-500"
                }`}
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-lg">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputBaseClass} pr-12 ${error
                    ? "border-2 border-red-500 ring-2 ring-red-300"
                    : "border border-gray-300 focus:ring-2 focus:ring-blue-500"
                  }`}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-600 font-bold text-lg text-center mt-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-lg transition duration-200"
          >
            Sign In
          </button>
        </form>

        <div className="text-center mt-4 text-gray-600 text-base">
          <span>No account yet? </span>
          <a href="/signup" className="text-blue-600 hover:underline font-medium">
            Request an Account
          </a>
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          © {new Date().getFullYear()} Dental CliniQueue | Internal Use Only
        </p>
      </div>
    </div>
  );
}
