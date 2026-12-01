import Input from "../../../components/infrastructure/common/Input";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

test("Render input component", async () => {
  render(<Input />);
  const input = screen.getByRole("textbox");
  await userEvent.type(input, "Kevroo");
  expect(input).toHaveValue("Kevroo");
});
