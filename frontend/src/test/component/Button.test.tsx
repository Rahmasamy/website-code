import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/shared/components/common/Buttons/Button";

describe("Button", () => {
  it("renders its label and handles clicks", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>أضيفي للسلة</Button>);

    await userEvent.click(screen.getByRole("button", { name: "أضيفي للسلة" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("uses vertical padding (not fixed heights) for every size", () => {
    render(
      <>
        <Button size="sm">sm</Button>
        <Button size="md">md</Button>
        <Button size="lg">lg</Button>
      </>,
    );

    expect(screen.getByRole("button", { name: "sm" })).toHaveClass("py-2.5");
    expect(screen.getByRole("button", { name: "md" })).toHaveClass("py-3");
    expect(screen.getByRole("button", { name: "lg" })).toHaveClass("py-4");
  });

  it("is disabled and shows a loading label while loading", () => {
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick}>
        تأكيد
      </Button>,
    );

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveTextContent("جاري التحميل...");
  });
});
