import React, { useState, useEffect } from "react";
import FilmForm from "../components/filmForm";
import FilmList from "../components/filmList";

function Home() {
  const [films, setFilms] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("films")) || [];
    setFilms(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("films", JSON.stringify(films));
  }, [films]);

  const saveFilm = (film) => {
    if (editing) {
      setFilms(films.map(f => f.id === editing.id ? {...film, id: editing.id} : f));
      setEditing(null);
    } else {
      setFilms([...films, { ...film, id: Date.now() }]);
    }
  };

  const deleteFilm = (id) => {
    setFilms(films.filter(f => f.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Film İzleme Listesi</h2>
      <FilmForm onSave={saveFilm} editingFilm={editing}/>
      <FilmList films={films} onDelete={deleteFilm} onEdit={setEditing}/>
    </div>
  );
}

export default Home;