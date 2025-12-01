import { useState } from "react";
import { apiPost } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await apiPost("/auth/login", {
        email,
        senha,
      });

      localStorage.setItem("token", res.token);

      window.location.href = "/dashboard"; // redirecionar
    } catch (err) {
      setErro("E-mail ou senha inválidos");
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>

      {erro && <p className="text-red-600 mb-2">{erro}</p>}

      <form className="space-y-4" onSubmit={handleLogin}>
        <input 
          className="w-full border px-3 py-2 rounded"
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input 
          className="w-full border px-3 py-2 rounded"
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={e => setSenha(e.target.value)}
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded">
          Entrar
        </button>
      </form>
    </div>
  );
}
