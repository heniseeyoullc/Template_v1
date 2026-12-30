import React from "react";

// @ts-ignore: Stylesheet modules are handled by the bundler.
import styles from "./Button.sass";

import { ButtonProps } from "./Button.types";

const Button = ({ className, children, ...props }: ButtonProps) => {
  return (
    <button className={className} {...props}>
      {children ? children : "Button"}
    </button>
  );
};

export default React.memo(Button);
