import React from "react";

import styles from "./Wrapper.sass";

import { WrapperProps } from "./Wrapper.types";

const Wrapper = ({ className, children }: WrapperProps) => {
  return <div className={className}>{children}</div>;
};
export default React.memo(Wrapper);
