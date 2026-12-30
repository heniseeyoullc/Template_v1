import React from "react";

import { LayoutProps } from "./Layout.types";

// @ts-ignore
import styles from "./Layout.sass";

const Layout = ({ children }: LayoutProps) => {
  return <div className={styles.layout}>{children}</div>;
};

export default React.memo(Layout);
