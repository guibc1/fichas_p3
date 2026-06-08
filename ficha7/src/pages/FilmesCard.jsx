import React from "react";
import { Alert, Spinner } from "reactstrap";
import CardView from "../components/CardView";

const FilmesCard = ({ data, loading, erro }) => {
  return (
    <>
      <h1>Lista de filmes em card</h1>

      {erro && <Alert color="warning">{erro}</Alert>}

      {loading ? (
        <div className="text-center mt-4">
          <Spinner color="dark" />
          <p className="mt-2">A carregar filmes...</p>
        </div>
      ) : (
        <CardView data={data} />
      )}
    </>
  );
};

export default FilmesCard;