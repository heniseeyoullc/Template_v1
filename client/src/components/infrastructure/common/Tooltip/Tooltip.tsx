import React from "react";

// @ts-ignore
import styles from "./Tooltip.sass";

import { TooltipProps } from "./Tooltip.types";

const Tooltip = ({ className, ...props }: TooltipProps) => {
  return <div className={className} {...props}></div>;
};

export default React.memo(Tooltip);
