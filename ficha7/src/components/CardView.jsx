import React from "react";
import { Card, CardBody, CardTitle, CardText, CardImg, Row, Col } from "reactstrap";

const CardView = ({ data }) => {
  if (!Array.isArray(data) || data.length === 0) {
    return <p>Sem dados para mostrar.</p>;
  }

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

  const obterImagem = (item) => {
    return item.poster || item.imagem || item.image || item.foto || item.urlImagem || "";
  };

  const obterTitulo = (item) => {
    return (
      item.titulo ||
      item.title ||
      item.nome ||
      item.name ||
      item.id ||
      "Item"
    );
  };

  return (
    <Row>
      {data.map((item, index) => {
        const imagem = obterImagem(item);
        const titulo = obterTitulo(item);

        return (
          <Col sm="12" md="6" lg="4" key={item.id || index} className="mb-4">
            <Card className="h-100 shadow-sm">
              {imagem && (
                <CardImg
                  top
                  src={imagem}
                  alt={titulo}
                  className="movie-poster"
                />
              )}

              <CardBody>
                <CardTitle tag="h5">{titulo}</CardTitle>

                {Object.entries(item).map(([key, value]) => {
                  if (["poster", "imagem", "image", "foto", "urlImagem"].includes(key)) {
                    return null;
                  }

                  return (
                    <CardText key={key}>
                      <strong>{key}:</strong> {mostrarValor(value)}
                    </CardText>
                  );
                })}
              </CardBody>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
};

export default CardView;