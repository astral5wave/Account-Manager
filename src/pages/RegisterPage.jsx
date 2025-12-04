import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hashPassword from "../utils/hashPassword";
import { useAppContext } from "../context/appContext";

const RegisterPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  const navigate = useNavigate();
  const { dispatch, updateLocal } = useAppContext();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!fullName || !email || !pw) return setErr("Missing required fields");

    if (localStorage.getItem("userData"))
      return setErr("User already registered");

    const newUser = {
      isLoggedIn: true,
      fullName,
      email,
      hashedPassword: hashPassword(pw),
      phone: "",
      dob: "",
      country: "",
      city: "",
      rank: "Private",
    };

    dispatch({ type: "setData", payload: newUser });
    dispatch({ type: "login" });
    updateLocal(newUser);
    navigate("/account");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0f10]">
      <div className="w-full max-w-md bg-[#151a1c] border border-[#252b2d] rounded-xl p-10 shadow-[0_0_30px_rgba(0,0,0,0.65)]">
        <h2 className="text-center text-2xl font-semibold tracking-[0.25em] text-[#c5ced3] mb-8">
          CREATE ACCOUNT
        </h2>

        <form className="space-y-7" onSubmit={handleRegister}>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
            className="w-full bg-[#0f1314] border border-[#272e30] text-[#dbe3e6] rounded-md px-4 py-3 placeholder-[#6e797e]"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="unit@domain.com"
            className="w-full bg-[#0f1314] border border-[#272e30] text-[#dbe3e6] rounded-md px-4 py-3 placeholder-[#6e797e]"
          />

          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="********"
            className="w-full bg-[#0f1314] border border-[#272e30] text-[#dbe3e6] rounded-md px-4 py-3 placeholder-[#6e797e]"
          />

          <button
            type="submit"
            className="w-full bg-[#2a3236] text-[#d4dde2] font-semibold py-3 rounded-md tracking-widest hover:bg-[#343d41]"
          >
            REGISTER
          </button>
        </form>

        {err && <p className="text-center text-xs text-red-400 mt-5">{err}</p>}

        <p className="text-center text-xs text-[#707a7f] font-mono tracking-widest mt-8">
          ALREADY HAVE AN ACCOUNT?
          <button
            className="text-[#9fa9ae] ml-1 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            LOGIN
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
