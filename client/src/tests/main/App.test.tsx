import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import App from "../../App";

test("Render App Component", async () => {
  render(<App></App>);
  expect(await screen.findByRole("button")).toBeInTheDocument();
});
