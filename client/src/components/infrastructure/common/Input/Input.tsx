import React from "react";

// @ts-ignore
import styles from "./Input.sass";

import { InputProps } from "./Input.types";

const Input = ({ className, ...props }: InputProps) => {
  return <input className={`${styles.input} ${className || ""}`} {...props} />;
};

export default React.memo(Input);
