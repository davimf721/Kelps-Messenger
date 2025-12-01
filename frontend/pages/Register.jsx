import { useState } from "react";
import { apiPost } from "../services/api";

export default function Register() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    try {
      const res = await apiPost("/auth/register", {
        nome,
        email,
        senha,
      });

      alert("Conta criada com sucesso!");
      window.location.href = "/login";
    } catch (err) {
      setErro("Erro ao registrar usuário");
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Criar Conta</h2>

      {erro && <p className="text-red-600 mb-2">{erro}</p>}

      <form className="space-y-4" onSubmit={handleRegister}>
        <input 
          className="w-full border px-3 py-2 rounded"
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
        />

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

        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded">
          Registrar
        </button>
      </form>
    </div>
  );
}
