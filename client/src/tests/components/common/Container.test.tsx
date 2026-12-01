import Container from "../../../components/infrastructure/common/Container";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

test("Render container component: children", () => {
  render(
    <Container>
      <div>Hello, World</div>
    </Container>,
  );
  expect(screen.getByText("Hello, World")).toBeInTheDocument();
});
