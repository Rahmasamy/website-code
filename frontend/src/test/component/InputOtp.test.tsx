import { useState } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputOtp } from "@/shared/components/common/Input/InputOtp";

function ControlledOtp({ length = 6 }: { length?: number }) {
  const [value, setValue] = useState("");
  return (
    <>
      <InputOtp length={length} value={value} onChange={setValue} />
      <output data-testid="otp-value">{value}</output>
    </>
  );
}

const boxes = () => screen.getAllByRole("textbox");

describe("InputOtp", () => {
  it("renders one labelled box per digit", () => {
    render(<ControlledOtp />);

    expect(boxes()).toHaveLength(6);
    expect(screen.getByLabelText("رقم التحقق 1")).toBeInTheDocument();
  });

  it("writes typed digits in order and moves focus forward", async () => {
    const user = userEvent.setup();
    render(<ControlledOtp />);

    await user.click(boxes()[0]);
    await user.keyboard("123");

    expect(screen.getByTestId("otp-value")).toHaveTextContent("123");
    expect(boxes()[0]).toHaveValue("1");
    expect(boxes()[2]).toHaveValue("3");
    expect(boxes()[3]).toHaveFocus();
  });

  it("writes into the first empty box when a later box is clicked (regression)", async () => {
    const user = userEvent.setup();
    render(<ControlledOtp />);

    await user.click(boxes()[5]);
    await user.keyboard("7");

    expect(boxes()[0]).toHaveValue("7");
    expect(screen.getByTestId("otp-value")).toHaveTextContent("7");
  });

  it("ignores non-digit characters", async () => {
    const user = userEvent.setup();
    render(<ControlledOtp />);

    await user.click(boxes()[0]);
    await user.keyboard("a");

    expect(screen.getByTestId("otp-value")).toHaveTextContent("");
  });

  it("fills all boxes from a pasted code", async () => {
    const user = userEvent.setup();
    render(<ControlledOtp />);

    await user.click(boxes()[0]);
    await user.paste("654321");

    expect(screen.getByTestId("otp-value")).toHaveTextContent("654321");
    expect(boxes()[5]).toHaveValue("1");
  });

  it("clears the previous box on Backspace from an empty box", async () => {
    const user = userEvent.setup();
    render(<ControlledOtp />);

    await user.click(boxes()[0]);
    await user.keyboard("12{Backspace}{Backspace}");

    expect(screen.getByTestId("otp-value")).toHaveTextContent("");
  });
});
