import React from "react";

// @ts-ignore: Stylesheet modules are handled by the bundler.
import styles from "./Card.sass";

import { CardProps } from "./Card.types";

function Card({ className, children }: CardProps) {
  return <div className={className}>{children}</div>;
}

export default React.memo(Card);
