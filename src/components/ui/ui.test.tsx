// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Input } from "./Input";
import { Select } from "./Select";
import { Textarea } from "./Textarea";
import { RadioGroup } from "./RadioGroup";
import { CheckboxGroup } from "./CheckboxGroup";
import { Stepper } from "./Stepper";
import ProductImage from "../ProductImage";

describe("UI Form Primitives", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders Input, Select, and Textarea with default auto-generated IDs and optional props", () => {
    const onSelect = vi.fn();
    const onTextChange = vi.fn();

    render(
      <div>
        <Input label="Auto Field" />
        <Select
          label="Role"
          options={[{ value: "dev", label: "Developer" }]}
          value=""
          onChange={onSelect}
        />
        <Textarea label="Notes" value="Hello" onChange={onTextChange} />
      </div>,
    );

    expect(screen.getByLabelText("Auto Field").id).toBeTruthy();
    expect(screen.getByText("Select a country")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Role"), {
      target: { value: "dev" },
    });
    expect(onSelect).toHaveBeenCalledWith("dev");

    fireEvent.change(screen.getByLabelText("Notes"), {
      target: { value: "Hello!" },
    });
    expect(onTextChange).toHaveBeenCalled();
  });

  it("renders RadioGroup, CheckboxGroup, and Stepper across default and error states", () => {
    const onRadio = vi.fn();
    const onCheckbox = vi.fn();

    render(
      <div>
        <Stepper
          steps={[
            { number: 1, label: "Step 1" },
            { number: 2, label: "Step 2" },
            { number: 3, label: "Step 3" },
          ]}
          currentStep={2}
        />
        <RadioGroup
          label="Choice"
          name="choice"
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          selected="a"
          onChange={onRadio}
          error="Required choice"
        />
        <CheckboxGroup
          label="Tags"
          options={[
            { value: "x", label: "Tag X" },
            { value: "y", label: "Tag Y" },
          ]}
          selected={["x"]}
          onChange={onCheckbox}
          error="Required tag"
        />
      </div>,
    );

    expect(screen.getByText("Required choice")).toBeTruthy();
    expect(screen.getByText("Required tag")).toBeTruthy();
    expect(screen.getByText("Step 1").closest("[aria-current]")).toBeNull();
    expect(
      screen.getByText("Step 2").closest('[aria-current="step"]'),
    ).toBeTruthy();
    expect(screen.getByText("Step 3")).toBeTruthy();

    fireEvent.click(screen.getByLabelText("Beta"));
    expect(onRadio).toHaveBeenCalledWith("b");

    fireEvent.click(screen.getByLabelText("Tag Y"));
    expect(onCheckbox).toHaveBeenCalledWith("y");
  });

  it("resets ProductImage fallback state when src changes", () => {
    const { rerender } = render(
      <ProductImage src="https://example.com/broken.jpg" alt="Mouse" />,
    );

    fireEvent.error(screen.getByRole("img", { name: "Mouse" }));
    expect(
      screen.getByRole("img", { name: "Image unavailable: Mouse" }),
    ).toBeTruthy();

    rerender(
      <ProductImage src="https://example.com/recovered.jpg" alt="Mouse" />,
    );
    const recoveredImg = screen.getByRole("img", { name: "Mouse" });
    expect(recoveredImg.getAttribute("src")).toBe(
      "https://example.com/recovered.jpg",
    );
  });
});
