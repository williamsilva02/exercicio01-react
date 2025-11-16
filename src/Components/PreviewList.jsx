import React from "react";
import "./PreviewList.css";

export default function PreviewList({ items }) {
  return (
    <div className="form-card">
      <h2>Dados Enviados</h2>

      {items.length === 0 ? (
        <p className="empty-message">Nenhum dado cadastrado ainda.</p>
      ) : (
        <ul className="preview-list">
          {items.map((item, index) => (
            <li key={index} className="preview-item">
              <p><strong>Nome:</strong> {item.nome}</p>
              <p><strong>Contato:</strong> {item.contato}</p>
              <p><strong>Endereço:</strong> {item.endereco}</p>

              {item.tipo && (
                <>
                  <p><strong>Tipo:</strong> {item.tipo}</p>
                  <p><strong>Data:</strong> {item.data}</p>
                  <p><strong>Desdobramentos:</strong> {item.desdobramentos}</p>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
