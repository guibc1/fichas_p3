import React from "react";
import { Table } from "reactstrap";

const TableView = ({ data }) => {
  if (!Array.isArray(data) || data.length === 0) {
    return <p>Sem dados para mostrar.</p>;
  }

  // Recolhe todas as colunas existentes em todos os objetos recebidos,
  // e não apenas as colunas do primeiro objeto.
  const columns = Array.from(
    new Set(data.flatMap((item) => Object.keys(item)))
  );

  const mostrarValor = (valor) => {
    if (valor === null || valor === undefined || valor === "") {
      return "—";
    }

    if (Array.isArray(valor)) {
      return valor.join(", ");
    }

    if (typeof valor === "object") {
      return JSON.stringify(valor);
    }

    return valor;
  };

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          {columns.map((coluna) => (
            <th key={coluna}>{coluna}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((linha, index) => (
          <tr key={linha.id || index}>
            {columns.map((coluna) => (
              <td key={coluna}>{mostrarValor(linha[coluna])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default TableView;