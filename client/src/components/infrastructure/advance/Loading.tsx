import React from "react";

import { LoadingProps } from "../../../types/index.types";

function Loading({ className, ...props }: LoadingProps) {
  return (
    <div className={className} {...props}>
      {/* Loading component goes here */}
    </div>
  );
}

export default React.memo(Loading);
