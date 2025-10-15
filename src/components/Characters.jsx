import React, { useState, useEffect } from "react";

const Characters = ({ characters, setCharacters }) => {
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState({});
  const [search, setSearch] = useState("");

  const API_URL = `https://rickandmortyapi.com/api/character/?page=${page}&name=${search}`;

  // Cargar personajes según página o búsqueda
  const fetchCharacters = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCharacters(data.results || []);
      setInfo(data.info || {});
    } catch (error) {
      console.error("Error al obtener personajes:", error);
      setCharacters([]);
    }
  };

  // Cada vez que cambian page o search, recargamos
  useEffect(() => {
    fetchCharacters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  // Metodo para resetear los personajes
  const resetCharacters = () => {
    setCharacters(null);
  };

  // Cambiar página
  const handlePrev = () => {
    if (info.prev) setPage(page - 1);
  };

  const handleNext = () => {
    if (info.next) setPage(page + 1);
  };

  return (
    <div className="characters">
      <div className="characters-header">
        <h1>Personajes</h1>

        <input
          type="text"
          placeholder="Buscar personaje..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <span className="back-home" onClick={resetCharacters}>
          Regresar al inicio
        </span>
      </div>

      <div className="container-characters">
        {characters.length > 0 ? (
          characters.map((character, index) => (
            <div className="character-container" key={index}>
              <div>
                <img src={character.image} alt={character.name} />
              </div>
              <div>
                <h3>{character.name}</h3>
                <h6>
                  {character.status === "Alive" ? (
                    <>
                      <span className="alive" /> Alive
                    </>
                  ) : (
                    <>
                      <span className="dead" /> Dead
                    </>
                  )}
                </h6>
                <p>
                  <span className="text-grey">Episodios: </span>
                  <span>{character.episode.length}</span>
                </p>
                <p>
                  <span className="text-grey">Especie: </span>
                  <span>{character.species}</span>
                </p>
              </div>
            </div>
          ))
        ) : (
          <p>No se encontraron personajes.</p>
        )}
      </div>

      <div className="pagination">
        <button onClick={handlePrev} disabled={!info.prev}>
          Anterior
        </button>
        <span>Página {page}</span>
        <button onClick={handleNext} disabled={!info.next}>
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Characters;
