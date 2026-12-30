import React from "react";

// @ts-ignore
import styles from "./Dashboard.sass";

import { DashboardProps } from "./Dashboard.types";

import Container from "../../common/Container/Container";

const Dashboard = ({ className, children, ...props }: DashboardProps) => {
  return (
    <Container className={className} {...props}>
      {/* Dashboard component goes here */}
      {children}
    </Container>
  );
};

export default React.memo(Dashboard);
