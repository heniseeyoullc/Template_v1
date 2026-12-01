import Wrapper from "../../../components/infrastructure/common/Wrapper";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

test("Render Wrapper Component", () => {
  render(
    <Wrapper>
      <div>Hello, World</div>
    </Wrapper>,
  );
  expect(screen.getByText("Hello, World")).toBeInTheDocument();
});
