import Progress from "../../../components/infrastructure/common/Progress";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

test("Render Progress Bar Component: value = 50%", () => {
  render(<Progress value={50}></Progress>);
  expect(screen.getByRole("progressbar")).toHaveAttribute("value", "50");
});
