import React from "react";

import Container from "../components/infrastructure/common/Container";
import Dashboard from "../components/infrastructure/advance/Dashboard";

function Home() {
  return (
    <Container>
      <Dashboard className={`dashboard`}>
        <h1>Hello</h1>
      </Dashboard>
    </Container>
  );
}

export default Home;
