import React from "react";

// @ts-ignore: Stylesheet modules are handled by the bundler.
import styles from "./Progress.sass";

import { ProgressProps } from "./Progress.types";

function Progress({ className, children, ...props }: ProgressProps) {
  return (
    <progress
      className={`${styles.progress} ${className || ""}`}
      value={props.value}
    ></progress>
  );
}

export default React.memo(Progress);
