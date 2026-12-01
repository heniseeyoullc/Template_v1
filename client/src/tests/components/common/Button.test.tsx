import Button from "../../../components/infrastructure/common/Button";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

test("Render button components", () => {
  render(<Button>Click Me</Button>);
  expect(screen.getByText("Click Me")).toBeInTheDocument();
});
