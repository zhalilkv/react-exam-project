import styled from "styled-components";

const Cards = ({ character }) => {
  return (
    <StyledCards>
      <img src={character.image} alt={character.name} />

      <StyledCardContent>
        <div>
          <h3>{character.name}</h3>
          <p>Status: {character.status}</p>
        </div>
        <div>
          <p>
            <StyledP>Last known location:</StyledP>
            {character.location.name}
          </p>
        </div>
        <p>
          <StyledP>First seen in:</StyledP> {character.origin.name}
        </p>
      </StyledCardContent>
    </StyledCards>
  );
};

export default Cards;

const StyledCards = styled.div`
  display: flex;
  background: #474545;
  border-radius: 6px;
  overflow: hidden;
  color: #e7e3e3;
  margin-bottom: 10px;

  img {
    width: 140px;
    height: 100%;
    object-fit: cover;
    padding-right: 15px;
  }

  h3 {
    margin-bottom: 6px;
  }
`;

const StyledCardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  font-size: 14px;
`;

const StyledP = styled.p`
  color: grey;
  padding-bottom: 2px;
`;
