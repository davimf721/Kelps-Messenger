import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d0f14] text-gray-200 flex flex-col">

      {/* NAVBAR */}
      <header className="w-full border-b border-white/10 bg-[#0d0f14]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-semibold tracking-wide text-white">
            Sistema de Mensageria
          </h1>

          <nav className="flex gap-4">
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition font-medium"
            >
              Criar Conta
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="flex-1 flex items-center justify-center">
        <div className="max-w-3xl mx-auto px-6 text-center animate-fadeIn">
          <h2 className="text-5xl font-extrabold text-white leading-tight mb-6">
            Modernize sua comunicação com o Time de TI
          </h2>

          <p className="text-lg text-gray-400 mb-10">
            Um sistema interno de mensageria criado para agilizar suporte, abrir chamados
            e manter comunicação em tempo real com toda a equipe de TI.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/login"
              className="px-6 py-3 text-lg rounded-xl bg-blue-600 hover:bg-blue-700 
              transition shadow-lg shadow-blue-600/20 font-medium"
            >
              Fazer Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 text-lg rounded-xl bg-gray-700 hover:bg-gray-600 
              transition font-medium"
            >
              Criar Conta
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-[#11131a] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-center text-3xl font-bold text-white mb-14">
            Por que usar o Sistema de Mensageria?
          </h3>

          <div className="grid md:grid-cols-3 gap-10">
            
            <div className="p-8 bg-[#1a1d25] rounded-xl border border-white/10 
            hover:border-blue-600 transition text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h4 className="text-xl font-semibold text-white mb-2">Tempo Real</h4>
              <p className="text-gray-400">
                Mensagens instantâneas usando WebSockets para comunicação rápida.
              </p>
            </div>

            <div className="p-8 bg-[#1a1d25] rounded-xl border border-white/10 
            hover:border-blue-600 transition text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h4 className="text-xl font-semibold text-white mb-2">Altamente Seguro</h4>
              <p className="text-gray-400">
                Autenticação moderna, tokens seguros e criptografia ponta-a-ponta.
              </p>
            </div>

            <div className="p-8 bg-[#1a1d25] rounded-xl border border-white/10 
            hover:border-blue-600 transition text-center">
              <div className="text-4xl mb-4">💼</div>
              <h4 className="text-xl font-semibold text-white mb-2">Focado em TI</h4>
              <p className="text-gray-400">
                Criado para empresas que precisam de agilidade no suporte técnico.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-gray-500 bg-[#0d0f14] border-t border-white/10">
        © {new Date().getFullYear()} Sistema de Mensageria — Todos os direitos reservados.
      </footer>

    </div>
  );
}
