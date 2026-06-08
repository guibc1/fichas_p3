import React from "react";
import { Alert, Spinner } from "reactstrap";
import TableView from "../components/TableView";

const FilmesTable = ({ data, loading, erro }) => {
  return (
    <>
      <h1>Lista de filmes em tabela</h1>

      {erro && <Alert color="warning">{erro}</Alert>}

      {loading ? (
        <div className="text-center mt-4">
          <Spinner color="dark" />
          <p className="mt-2">A carregar filmes...</p>
        </div>
      ) : (
        <TableView data={data} />
      )}
    </>
  );
};

export default FilmesTable;