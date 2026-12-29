import React from "react";

import Container from "../components/infrastructure/common/Container";
import Dashboard from "../components/infrastructure/advance/Dashboard";


function Home() {
  return (
    <Container>
      <Dashboard className={`dashboard`}></Dashboard>
    </Container>
  );
}

export default Home;
