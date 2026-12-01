import React from "react";

// @ts-ignore: Stylesheet modules are handled by the bundler.
import "../../../assets/styles/sass/components/infrastructure/common/Progress.sass";

import { ProgressProps } from "../../../types/index.types";

function Progress({ className, ...props }: ProgressProps) {
  return <progress className={className} value={props.value}></progress>;
}

export default React.memo(Progress);
