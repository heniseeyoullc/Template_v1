import React from "react";

// @ts-ignore
import styles from "./Indicator.sass";

import { IndicatorProps } from "./Indicator.types";

const Indicator = ({ className, ...props }: IndicatorProps) => {
  return <div className={className} {...props}></div>;
};

export default React.memo(Indicator);
