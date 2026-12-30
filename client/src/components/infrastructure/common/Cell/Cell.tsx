import React from "react";

import { CellProps } from "./Cell.types";

// @ts-ignore Importing SASS file for styling purposes
import styles from "./Cell.sass";

function Cell({ className, children, ...props }: CellProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export default React.memo(Cell);
