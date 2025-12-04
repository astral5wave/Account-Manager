import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hashPassword from "../utils/hashPassword";
import { useAppContext } from "../context/appContext";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  const navigate = useNavigate();
  const { dispatch, updateLocal } = useAppContext();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !pw) return setErr("Missing email or password");

    const stored = JSON.parse(localStorage.getItem("userData"));
    if (!stored) return setErr("User not registered");

    if (stored.email === email && stored.hashedPassword === hashPassword(pw)) {
      const updated = { ...stored, isLoggedIn: true };
      dispatch({ type: "setData", payload: updated });
      dispatch({ type: "login" });
      updateLocal(updated);
      navigate("/account");
      return;
    }

    setErr("Invalid credentials");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0f10]">
      <div className="w-full max-w-md bg-[#151a1c] border border-[#252b2d] rounded-xl p-10 shadow-[0_0_30px_rgba(0,0,0,0.65)]">
        <h2 className="text-center text-2xl font-semibold tracking-[0.25em] text-[#c5ced3] mb-8">
          SYSTEM LOGIN
        </h2>

        <form className="space-y-7" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="text-[#8d969b] text-sm font-mono tracking-widest">
              EMAIL IDENTIFIER
            </label>
            <input
              type="email"
              placeholder="user@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0f1314] border border-[#272e30] text-[#dbe3e6] rounded-md px-4 py-3 font-mono placeholder-[#6e797e]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[#8d969b] text-sm font-mono tracking-widest">
              ACCESS PASSWORD
            </label>
            <input
              type="password"
              placeholder="********"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="w-full bg-[#0f1314] border border-[#272e30] text-[#dbe3e6] rounded-md px-4 py-3 font-mono placeholder-[#6e797e]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2a3236] text-[#d4dde2] font-semibold py-3 rounded-md tracking-widest hover:bg-[#343d41]"
          >
            AUTHORIZE
          </button>
        </form>

        {err && <p className="text-center text-xs text-red-400 mt-5">{err}</p>}

        <p className="text-center text-xs text-[#707a7f] font-mono tracking-widest mt-8">
          NO ACCOUNT?
          <button
            className="text-[#9fa9ae] ml-1 cursor-pointer hover:underline"
            onClick={() => navigate("/register")}
          >
            ENLIST
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
