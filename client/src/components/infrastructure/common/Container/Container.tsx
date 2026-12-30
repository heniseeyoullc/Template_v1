import React from "react";

// @ts-ignore: Stylesheet modules are handled by the bundler.
import "./Container.sass";

import { ContainerProps } from "./Container.types";

const Container = ({ className, children, ...props }: ContainerProps) => {
  return (
    <section className={className} {...props}>
      {children}
    </section>
  );
};

export default React.memo(Container);
