import { useState } from "react";

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", formData);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-10 rounded-3xl w-full max-w-md shadow-2xl border border-zinc-800"
      >

        <h1 className="text-4xl font-bold text-white mb-2">
          EtheralTask
        </h1>

        <p className="text-zinc-400 mb-8">
          Welcome back 👋
        </p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-zinc-800 text-white mb-4 outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-4 rounded-xl bg-zinc-800 text-white mb-6 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-violet-600 hover:bg-violet-700 transition-all p-4 rounded-xl text-white font-semibold"
        >
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;