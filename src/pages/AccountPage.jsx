import { useState } from "react";
import { useAppContext } from "../context/appContext";
import { useNavigate } from "react-router-dom";

const AccountPage = () => {
  const { userData, dispatch, updateLocal, logout } = useAppContext();
  const navigate = useNavigate();
  const [data, setData] = useState(userData);
  const [err, setErr] = useState("");

  const updateHandler = (e) => {
    e.preventDefault();
    if (!data.fullName || !data.email) return setErr("Missing required fields");

    const updated = { ...data, isLoggedIn: true };
    dispatch({ type: "setData", payload: updated });
    updateLocal(updated);
    setErr("");
    alert("Account updated");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a1012] p-6">
      <div className="w-full max-w-2xl bg-[#13191c] border border-[#2b3437] rounded-2xl p-10 shadow-[0_0_45px_rgba(0,0,0,0.75)] backdrop-blur-md">
        <h2 className="text-3xl font-semibold tracking-[0.25em] text-[#dfe9ee] mb-10 text-center">
          ACCOUNT INFORMATION
        </h2>

        <form className="space-y-7" onSubmit={updateHandler}>
          <Input placeholder="John Doe" value={data.fullName} onChange={(v) => setData({ ...data, fullName: v })} />
          <Input placeholder="unit@domain.com" value={data.email} onChange={(v) => setData({ ...data, email: v })} />
          <Input placeholder="+91 9876543210" value={data.phone} onChange={(v) => setData({ ...data, phone: v })} />
          <DateInput value={data.dob} onChange={(v) => setData({ ...data, dob: v })} />
          <Input placeholder="Country" value={data.country} onChange={(v) => setData({ ...data, country: v })} />
          <Input placeholder="City" value={data.city} onChange={(v) => setData({ ...data, city: v })} />

          <select
            value={data.rank}
            onChange={(e) => setData({ ...data, rank: e.target.value })}
            className="w-full bg-[#1d2427] border border-[#3a4549] rounded-md px-4 py-3 text-[#dce6eb] tracking-wider focus:outline-none focus:border-[#4ebdf8] focus:shadow-[0_0_12px_#4ebdf88a] transition"
          >
            <option>Private</option>
            <option>Corporal</option>
            <option>Sergeant</option>
            <option>Lieutenant</option>
            <option>Captain</option>
          </select>

          {err && <p className="text-red-500 text-sm">{err}</p>}

          <button
            type="submit"
            className="w-full bg-[#2d3539] text-[#e8f3f9] font-semibold py-3 rounded-md tracking-widest hover:bg-[#3b4449] shadow-[0_0_12px_rgba(78,189,248,0.2)] hover:shadow-[0_0_18px_rgba(78,189,248,0.35)] transition"
          >
            UPDATE
          </button>
        </form>

        <div className="mt-10 text-center">
          <button
            className="text-red-500 font-mono tracking-widest hover:underline hover:text-red-400 transition"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            LOGOUT
          </button>
        </div>
      </div>
    </div>
  );
};

// Smaller input component to avoid repeating classes
const Input = ({ value, onChange, placeholder }) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full bg-[#1d2427] border border-[#3a4549] rounded-md px-4 py-3 text-[#dfe9ee] placeholder-[#798387] tracking-wider focus:outline-none focus:border-[#4ebdf8] focus:shadow-[0_0_12px_#4ebdf88a] transition"
  />
);

const DateInput = ({ value, onChange }) => (
  <input
    type="date"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full bg-[#1d2427] border border-[#3a4549] rounded-md px-4 py-3 text-[#dfe9ee] tracking-wider focus:outline-none focus:border-[#4ebdf8] focus:shadow-[0_0_12px_#4ebdf88a] transition"
  />
);

export default AccountPage;
