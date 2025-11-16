import { useState } from "react";
import "./InputForm.css";

export default function InputForm({ onSubmit }) {
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [endereco, setEndereco] = useState("");
  const [focused, setFocused] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ nome, contato, endereco });

    setNome("");
    setContato("");
    setEndereco("");
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 className="form-title">Identificação do Cidadão</h2>

      {/* Nome */}
      <div className="form-group">
        <label className="form-label">Nome do Solicitante</label>
        <input
          type="text"
          className={`form-input ${focused === "nome" ? "focused" : ""}`}
          required
          value={nome}
          onFocus={() => setFocused("nome")}
          onBlur={() => setFocused("")}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>

      {/* Contato */}
      <div className="form-group">
        <label className="form-label">Contato</label>
        <input
          type="text"
          className={`form-input ${focused === "contato" ? "focused" : ""}`}
          required
          value={contato}
          onFocus={() => setFocused("contato")}
          onBlur={() => setFocused("")}
          onChange={(e) => setContato(e.target.value)}
        />
      </div>

      {/* Endereço */}
      <div className="form-group">
        <label className="form-label">Endereço Completo</label>
        <textarea
          className={`form-textarea ${focused === "endereco" ? "focused" : ""}`}
          required
          value={endereco}
          onFocus={() => setFocused("endereco")}
          onBlur={() => setFocused("")}
          onChange={(e) => setEndereco(e.target.value)}
        />
      </div>

      {/* Botão */}
      <button
        type="submit"
        className={`form-button ${focused === "button" ? "hovered" : ""}`}
        onMouseEnter={() => setFocused("button")}
        onMouseLeave={() => setFocused("")}
      >
        Salvar dados
      </button>
    </form>
  );
}
