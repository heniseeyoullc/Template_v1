import React from "react";

import { FooterProps } from "../../../types/index.types";

// @ts-ignore Importing SASS file for styling purposes
import "../../../assets/styles/sass/components/infrastructure/common/Footer.sass";

function Footer({ className, children, ...props }: FooterProps) {
  return (
    <footer className={className} {...props}>
      {children}
    </footer>
  );
}

export default React.memo(Footer);
