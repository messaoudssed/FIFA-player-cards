import React from "react";
import { Container } from "react-bootstrap";
import PlayersList from "./PlayersList";  // Ensure correct path

function App() {
  return (
    <Container>
      <h1 className="my-4">FIFA Player Cards</h1>
      <PlayersList />
    </Container>
  );
}

export default App;
