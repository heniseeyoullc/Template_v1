import React from "react";

import { LayoutProps } from "../../../types/index.types";

// @ts-ignore Importing SASS file for styling purposes
import style from "../../../assets/styles/sass/components/infrastructure/common/Layout.sass";

function Layout({ className, children, ...props }: LayoutProps) {
  return (
    <div className={className} {...props}>
      <div className={``}> {children}</div>
    </div>
  );
}

export default React.memo(Layout);
