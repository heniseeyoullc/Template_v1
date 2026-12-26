import React from "react";

import { CardProps } from "../../../types/index.types";

function Card({ className, children }: CardProps) {
  return <div className={className}>{children}</div>;
}

export default React.memo(Card);
