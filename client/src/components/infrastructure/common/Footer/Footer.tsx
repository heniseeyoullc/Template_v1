import React from "react";

import { FooterProps } from "./Footer.types";

// @ts-ignore Importing SASS file for styling purposes
import "../../../assets/styles/sass/components/infrastructure/common/Footer.sass";

const Footer = ({ className, children, ...props }: FooterProps) => {
  return (
    <footer className={className} {...props}>
      {children}
    </footer>
  );
};

export default React.memo(Footer);
