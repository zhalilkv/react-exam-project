import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constant/api";
import Cards from "./Cards";
import styled from "styled-components";

const Characters = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getCharacters = async () => {
    try {
      const res = await fetch(BASE_URL);
      const result = await res.json();

      setData(result.results);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCharacters();
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <StyledApiRender>
      {data.map((item) => (
        <Cards key={item.id} character={item} />
      ))}
    </StyledApiRender>
  );
};
export default Characters;

const StyledApiRender = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;
