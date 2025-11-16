import React, { useState } from "react";
import "./BodyForm.css";

export default function BodyForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    tipo: "",
    data: "",
    desdobramentos: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      tipo: "",
      data: "",
      desdobramentos: ""
    });
  }

  return (
    <div className="form-card">
      <h2>Informações da Ocorrência</h2>

      <form onSubmit={handleSubmit} className="form-container">

        <div className="form-group">
          <label>Tipo de Ocorrência Registrada</label>
          <select name="tipo" value={formData.tipo} onChange={handleChange} required>
            <option value="">Selecione...</option>
            <option value="Alagamento/Inundação">Alagamento/Inundação</option>
            <option value="Incêndio Florestal">Incêndio Florestal</option>
            <option value="Desabamento/Colapso Estrutural">Desabamento/Colapso Estrutural</option>
            <option value="Rompimento/Colapso de Barragens">
              Rompimento/Colapso de Barragens
            </option>
          </select>
        </div>

        <div className="form-group">
          <label>Data da Ocorrência</label>
          <input 
            type="date" 
            name="data" 
            value={formData.data} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Desdobramentos</label>
          <textarea
            name="desdobramentos"
            value={formData.desdobramentos}
            onChange={handleChange}
            rows={4}
            placeholder="Descreva brevemente os desdobramentos..."
          />
        </div>

        <button type="submit" className="btn-submit">Salvar Dados</button>
      </form>
    </div>
  );
}
