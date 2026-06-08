import React, { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router-dom";

import "./App.css";

import MyNavbar from "./components/NavBar";
import Footer from "./components/Footer";

import Home from "./pages/home";
import FilmesTable from "./pages/FilmesTable";
import FilmesCard from "./pages/FilmesCard";
import Contacts from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const filmesExemplo = [
  {
    id: 1,
    titulo: "Batman",
    data_lancamento: "2022-03-04",
    avaliacao: 7.8,
    votos: 12000,
    sinopse: "Filme de exemplo apresentado quando a API TMDB não está configurada.",
    poster: ""
  },
  {
    id: 2,
    titulo: "Avatar",
    data_lancamento: "2009-12-18",
    avaliacao: 7.9,
    votos: 25000,
    sinopse: "Filme de exemplo apresentado quando a API TMDB não está configurada.",
    poster: ""
  },
  {
    id: 3,
    titulo: "Inception",
    data_lancamento: "2010-07-16",
    avaliacao: 8.8,
    votos: 30000,
    sinopse: "Filme de exemplo apresentado quando a API TMDB não está configurada.",
    poster: ""
  }
];

function App() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const buscarFilmes = async () => {
      const token = process.env.REACT_APP_TMDB_ACCESS_TOKEN;
      const apiKey = process.env.REACT_APP_TMDB_API_KEY;

      try {
        setLoading(true);

        if (!token && !apiKey) {
          setFilmes(filmesExemplo);
          setErro(
            "A API TMDB ainda não está configurada. Foram carregados filmes de exemplo."
          );
          return;
        }

        const resposta = await axios.get(
          "https://api.themoviedb.org/3/movie/popular",
          {
            headers: token
              ? {
                  Authorization: `Bearer ${token}`,
                  accept: "application/json"
                }
              : {
                  accept: "application/json"
                },
            params: {
              language: "pt-PT",
              page: 1,
              ...(apiKey && !token ? { api_key: apiKey } : {})
            }
          }
        );

        const filmesFormatados = resposta.data.results.map((filme) => ({
          id: filme.id,
          titulo: filme.title,
          data_lancamento: filme.release_date,
          avaliacao: filme.vote_average,
          votos: filme.vote_count,
          sinopse: filme.overview || "Sem descrição disponível.",
          poster: filme.poster_path
            ? `https://image.tmdb.org/t/p/w300${filme.poster_path}`
            : ""
        }));

        setFilmes(filmesFormatados);
        setErro("");
      } catch (error) {
        console.error("Erro ao carregar filmes:", error);
        setFilmes(filmesExemplo);
        setErro(
          "Não foi possível carregar os filmes da API TMDB. Foram apresentados filmes de exemplo."
        );
      } finally {
        setLoading(false);
      }
    };

    buscarFilmes();
  }, []);

  return (
    <div className="app-layout">
      <MyNavbar />

      <main className="main-content container mt-4 mb-4">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/filmes-table"
            element={
              <FilmesTable data={filmes} loading={loading} erro={erro} />
            }
          />

          <Route
            path="/filmes-card"
            element={
              <FilmesCard data={filmes} loading={loading} erro={erro} />
            }
          />

          <Route path="/contacts" element={<Contacts />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;