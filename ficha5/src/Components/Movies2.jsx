import React, { Component } from 'react';

class MovieList extends Component {
  render() {
    const detalhe = 'Filme favorito';
    return (
      <div>
        <h1>Lista de Filmes - Props</h1>
        <Detalhe title='Título' value={detalhe} />
      </div>
    );
  }
}

function Detalhe(props) {
  return <p>{props.value}</p>;
}

export default MovieList;