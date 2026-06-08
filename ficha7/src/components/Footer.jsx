import React from "react";
import { Container, Row, Col } from "reactstrap";

const Footer = () => {
  return (
    <div style={{ backgroundColor: "#1b1c1d", color: "white", padding: "40px 0" }}>
      <Container>
        <Row>
          <Col md="4">
            <h5>Sobre</h5>
            <p>Sitemap</p>
            <p>Contactos</p>
            <p>Ajuda</p>
            <p>Planos</p>
          </Col>

          <Col md="4">
            <h5>Serviços</h5>
            <p>Filmes Populares</p>
            <p>Top Rated</p>
            <p>Now Playing</p>
            <p>Favoritos</p>
          </Col>

          <Col md="4">
            <h5>TMDB App</h5>
            <p>
              Aplicação desenvolvida com React, ReactStrap e API do TMDB.
              Explora filmes, vê detalhes e descobre novidades do cinema.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Footer;