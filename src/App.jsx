import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  const API = "https://api-usuarios-1-t9ob.onrender.com/usuarios";

  const buscarUsuarios = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setUsuarios(data);
  };

  useEffect(() => {
    buscarUsuarios();
  }, []);

  const criarUsuario = async () => {
    if (!nome || !email) return;

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email }),
    });

    setNome("");
    setEmail("");
    buscarUsuarios();
  };

  const deletarUsuario = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    buscarUsuarios();
  };

  return (
    <div className="container">
      <h1>👥 Usuários</h1>

      <div className="form">
        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn-criar" onClick={criarUsuario}>
          Criar
        </button>
      </div>

      {usuarios.length === 0 ? (
        <p>Nenhum usuário encontrado</p>
      ) : (
        usuarios.map((u) => (
          <div className="usuario" key={u.id}>
            <span>
              {u.nome} - {u.email}
            </span>
            <button
              className="btn-delete"
              onClick={() => deletarUsuario(u.id)}
            >
              Excluir
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
