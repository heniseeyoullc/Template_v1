import React from "react";

import { DashboardProps } from "../../../types/index.types";

import Container from "../common/Container";

function Dashboard({ className, children, ...props }: DashboardProps) {
  return (
    <Container className={className} {...props}>
      {/* Dashboard component goes here */}
      {children}
    </Container>
  );
}

export default React.memo(Dashboard);
