import React from "react";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  Button
} from "reactstrap";
import { Link } from "react-router-dom";

const MyNavbar = () => {
  return (
    <Navbar
      expand="md"
      className="px-4"
      style={{ backgroundColor: "#1b1c1d" }}
    >
      <NavbarBrand className="text-white">TMDB App</NavbarBrand>

      <Nav className="me-auto" navbar>
        <NavItem>
          <Link to="/" className="nav-link text-white">
            Início
          </Link>
        </NavItem>

        <NavItem>
          <Link to="/filmes-table" className="nav-link text-white">
            Lista de filmes (tabela)
          </Link>
        </NavItem>

        <NavItem>
          <Link to="/filmes-card" className="nav-link text-white">
            Lista de filmes (card)
          </Link>
        </NavItem>

        <NavItem>
          <Link to="/contacts" className="nav-link text-white">
            Contactos
          </Link>
        </NavItem>
      </Nav>

      <div className="d-flex gap-2">
        <Link to="/login">
          <Button outline color="light">
            Log in
          </Button>
        </Link>

        <Link to="/signup">
          <Button outline color="light">
            Sign Up
          </Button>
        </Link>
      </div>
    </Navbar>
  );
};

export default MyNavbar;