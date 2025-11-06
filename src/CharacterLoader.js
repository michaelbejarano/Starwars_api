// src/CharacterLoader.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

function CharacterLoader() {
  const [characters, setCharacters] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [massFilter, setMassFilter] = useState('');

  // === Cargar TODOS los personajes (no solo 10) ===
  useEffect(() => {
    const fetchAllCharacters = async () => {
      setLoading(true);
      let allCharacters = [];
      let url = 'https://swapi.dev/api/people/';

      try {
        // SWAPI usa paginación, así que recorremos todas las páginas
        while (url) {
          const res = await axios.get(url);
          allCharacters = [...allCharacters, ...res.data.results];
          url = res.data.next;
        }
        setCharacters(allCharacters);
        setFiltered(allCharacters);
      } catch (error) {
        console.error('Error cargando personajes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllCharacters();
  }, []);

  // === FILTROS Y BÚSQUEDA ===
  useEffect(() => {
    let results = characters;

    // Filtrar por nombre
    if (search.trim() !== '') {
      results = results.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filtrar por género
    if (genderFilter !== '') {
      results = results.filter(c => c.gender === genderFilter);
    }

    // Filtrar por peso (mass)
    if (massFilter !== '') {
      const [min, max] = massFilter.split('-').map(Number);
      results = results.filter(c => {
        const mass = parseFloat(c.mass);
        return !isNaN(mass) && mass >= min && mass <= max;
      });
    }

    setFiltered(results);
  }, [search, genderFilter, massFilter, characters]);

  return (
    <Container className="App">
      <h1>Personajes de Star Wars</h1>

      {/* === Controles de búsqueda y filtros === */}
      <Form className="mb-4">
        <Row className="g-2 justify-content-center">
          <Col xs={12} md={4}>
            <Form.Control
              type="text"
              placeholder="🔍 Buscar por nombre..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </Col>

          <Col xs={6} md={3}>
            <Form.Select
              value={genderFilter}
              onChange={e => setGenderFilter(e.target.value)}
            >
              <option value="">Género (todos)</option>
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
              <option value="n/a">No aplica</option>
              <option value="hermaphrodite">Hermafrodita</option>
            </Form.Select>
          </Col>

          <Col xs={6} md={3}>
            <Form.Select
              value={massFilter}
              onChange={e => setMassFilter(e.target.value)}
            >
              <option value="">Peso (todos)</option>
              <option value="0-50">0 - 50 kg</option>
              <option value="51-80">51 - 80 kg</option>
              <option value="81-120">81 - 120 kg</option>
              <option value="121-200">121 - 200 kg</option>
            </Form.Select>
          </Col>

          <Col xs={12} md="auto">
            <Button
              variant="outline-warning"
              onClick={() => {
                setSearch('');
                setGenderFilter('');
                setMassFilter('');
                setFiltered(characters);
              }}
            >
              🔄 Limpiar
            </Button>
          </Col>
        </Row>
      </Form>

      {/* === Lista de personajes === */}
      {loading ? (
        <p>Cargando personajes galácticos...</p>
      ) : (
        <Row>
          {filtered.length === 0 ? (
            <p>No se encontraron personajes.</p>
          ) : (
            filtered.map((character, index) => (
              <Col key={index} xs={12} sm={6} md={4} lg={3}>
                <Card className="card">
                  <Card.Body>
                    <Card.Title>{character.name}</Card.Title>
                    <Card.Text>
                      <strong>Género:</strong> {character.gender} <br />
                      <strong>Año de nacimiento:</strong> {character.birth_year} <br />
                      <strong>Peso:</strong> {character.mass} kg <br />
                      <strong>Altura:</strong> {character.height} cm
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>
      )}
    </Container>
  );
}

export default CharacterLoader;
