import React from "react";

// @ts-ignore: Stylesheet modules are handled by the bundler.
import "../../../assets/styles/sass/components/infrastructure/common/Input.sass";

import { InputProps } from "../../../types/index.types";

function Input({ className, ...props }: InputProps) {
  return <input className={className} {...props} />;
}

export default React.memo(Input);
