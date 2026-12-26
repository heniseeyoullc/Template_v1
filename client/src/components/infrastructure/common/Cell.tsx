import React from "react";

import { CellProps } from "../../../types/index.types";

// @ts-ignore Importing SASS file for styling purposes
import "../../../assets/styles/sass/components/infrastructure/common/Cell.sass";

function Cell({ className, children, ...props }: CellProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export default React.memo(Cell);
