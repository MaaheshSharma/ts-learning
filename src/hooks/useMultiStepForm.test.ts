// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useMultiStepForm } from "./useMultiStepForm";

const DRAFT_STORAGE_KEY = "react-ts-learning-checkout-draft";

describe("useMultiStepForm hook", () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });
  it("initializes with step 1 and default empty values", () => {
    const { result } = renderHook(() => useMultiStepForm());

    expect(result.current.currentStep).toBe(1);
    expect(result.current.isSubmitted).toBe(false);
    expect(result.current.formData.name).toBe("");
    expect(result.current.formData.skills).toEqual([]);
    expect(result.current.errors).toEqual({});
  });

  it("updates field values and clears field error on update", () => {
    const { result } = renderHook(() => useMultiStepForm());

    // Trigger step 1 validation to produce errors
    act(() => {
      result.current.nextStep();
    });
    expect(result.current.errors.name).toBe("Name is required.");

    // Update name
    act(() => {
      result.current.updateField("name", "Mahesh Sharma");
    });
    expect(result.current.formData.name).toBe("Mahesh Sharma");
    expect(result.current.errors.name).toBeUndefined();
  });

  it("toggles skills in and out of array", () => {
    const { result } = renderHook(() => useMultiStepForm());

    act(() => {
      result.current.handleSkillToggle("React");
    });
    expect(result.current.formData.skills).toEqual(["React"]);

    act(() => {
      result.current.handleSkillToggle("TypeScript");
    });
    expect(result.current.formData.skills).toEqual(["React", "TypeScript"]);

    // Untoggle React
    act(() => {
      result.current.handleSkillToggle("React");
    });
    expect(result.current.formData.skills).toEqual(["TypeScript"]);
  });

  it("blocks advancing from Step 1 if validation fails, and advances when valid", () => {
    const { result } = renderHook(() => useMultiStepForm());

    // 1. Try advancing with empty fields
    act(() => {
      const res = result.current.nextStep();
      expect(res.success).toBe(false);
    });
    expect(result.current.currentStep).toBe(1);
    expect(result.current.errors.name).toBe("Name is required.");
    expect(result.current.errors.email).toBe("Email is required.");
    expect(result.current.errors.phone).toBe("Phone number is required.");

    // 2. Test invalid formats
    act(() => {
      result.current.updateField("name", "M"); // < 2 chars
      result.current.updateField("email", "invalid-email");
      result.current.updateField("phone", "12345"); // !== 10 digits
    });
    act(() => {
      result.current.nextStep();
    });
    expect(result.current.errors.name).toBe("Name must be at least 2 characters.");
    expect(result.current.errors.email).toBe("Please enter a valid email address.");
    expect(result.current.errors.phone).toBe("Phone number must be exactly 10 digits.");

    // 3. Fill valid Step 1 values
    act(() => {
      result.current.updateField("name", "Mahesh Sharma");
      result.current.updateField("email", "mahesh@example.com");
      result.current.updateField("phone", "9876543210");
    });

    // Advance to Step 2
    act(() => {
      const res = result.current.nextStep();
      expect(res.success).toBe(true);
    });
    expect(result.current.currentStep).toBe(2);
    expect(result.current.errors).toEqual({});
  });

  it("blocks advancing from Step 2 if invalid, advances to Step 3 when valid", () => {
    const { result } = renderHook(() => useMultiStepForm());

    // Advance to Step 2 first
    act(() => {
      result.current.updateField("name", "Mahesh Sharma");
      result.current.updateField("email", "mahesh@example.com");
      result.current.updateField("phone", "9876543210");
    });
    act(() => {
      result.current.nextStep();
    });
    expect(result.current.currentStep).toBe(2);

    // Try advancing Step 2 with empty values
    act(() => {
      const res = result.current.nextStep();
      expect(res.success).toBe(false);
    });
    expect(result.current.currentStep).toBe(2);
    expect(result.current.errors.country).toBe("Please select a country.");
    expect(result.current.errors.gender).toBe("Please select your gender.");
    expect(result.current.errors.skills).toBe("Please select at least one skill.");
    expect(result.current.errors.bio).toBe("Please write a short bio.");

    // Fill bio with < 10 chars
    act(() => {
      result.current.updateField("bio", "Too short");
    });
    act(() => {
      result.current.nextStep();
    });
    expect(result.current.errors.bio).toBe("Bio must be at least 10 characters.");

    // Fill valid Step 2 values
    act(() => {
      result.current.updateField("country", "india");
      result.current.updateField("gender", "male");
      result.current.handleSkillToggle("React");
      result.current.updateField("bio", "Passionate frontend engineer with strong TS skills.");
    });

    // Advance to Step 3 (Review)
    act(() => {
      const res = result.current.nextStep();
      expect(res.success).toBe(true);
    });
    expect(result.current.currentStep).toBe(3);
  });

  it("supports going back with prevStep and preserves filled data", () => {
    const { result } = renderHook(() => useMultiStepForm());

    act(() => {
      result.current.updateField("name", "Mahesh Sharma");
      result.current.updateField("email", "mahesh@example.com");
      result.current.updateField("phone", "9876543210");
    });
    act(() => {
      result.current.nextStep();
    });
    expect(result.current.currentStep).toBe(2);

    // Go back
    act(() => {
      result.current.prevStep();
    });
    expect(result.current.currentStep).toBe(1);
    expect(result.current.formData.name).toBe("Mahesh Sharma");

    // Going back at step 1 does not decrement past 1
    act(() => {
      result.current.prevStep();
    });
    expect(result.current.currentStep).toBe(1);
  });

  it("handles submitForm and resetForm", () => {
    const { result } = renderHook(() => useMultiStepForm());

    act(() => {
      result.current.updateField("name", "Mahesh Sharma");
      result.current.submitForm();
    });
    expect(result.current.isSubmitted).toBe(true);

    act(() => {
      result.current.resetForm();
    });
    expect(result.current.isSubmitted).toBe(false);
    expect(result.current.currentStep).toBe(1);
    expect(result.current.formData.name).toBe("");
  });

  it("restores valid draft, handles invalid/non-object drafts, step 3 nextStep, and storage failures", () => {
    sessionStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        name: "Mahesh",
        email: 123,
        phone: "9876543210",
        country: "india",
        gender: "male",
        skills: ["React", 42],
        bio: "Hello",
      }),
    );

    const { result, unmount } = renderHook(() => useMultiStepForm());
    expect(result.current.formData.name).toBe("Mahesh");
    expect(result.current.formData.email).toBe("");
    expect(result.current.formData.skills).toEqual(["React"]);
    unmount();

    sessionStorage.setItem(DRAFT_STORAGE_KEY, "invalid-json{");
    expect(renderHook(() => useMultiStepForm()).result.current.formData.name).toBe(
      "",
    );

    sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(["not-object"]));
    expect(renderHook(() => useMultiStepForm()).result.current.formData.name).toBe(
      "",
    );

    sessionStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ skills: "not-array", currentStep: 99 }),
    );
    const invalidDraft = renderHook(() => useMultiStepForm());
    expect(invalidDraft.result.current.currentStep).toBe(1);
    expect(invalidDraft.result.current.formData).toEqual({
      name: "",
      email: "",
      phone: "",
      country: "",
      gender: "",
      skills: [],
      bio: "",
    });
    invalidDraft.unmount();

    // Clamps tampered step 3 down to 1 when step 1 is invalid, and down to 2 when step 2 is invalid
    sessionStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ name: "M", currentStep: 3 }),
    );
    const invalidStep1Restore = renderHook(() => useMultiStepForm());
    expect(invalidStep1Restore.result.current.currentStep).toBe(1);
    invalidStep1Restore.unmount();

    sessionStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        name: "Mahesh Sharma",
        email: "mahesh@example.com",
        phone: "9876543210",
        currentStep: 3,
      }),
    );
    const clampedToStep2 = renderHook(() => useMultiStepForm());
    expect(clampedToStep2.result.current.currentStep).toBe(2);
    clampedToStep2.unmount();

    // Restores step 3 cleanly when both step 1 and step 2 draft fields are valid
    sessionStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        name: "Mahesh Sharma",
        email: "mahesh@example.com",
        phone: "9876543210",
        country: "india",
        gender: "male",
        skills: ["React"],
        bio: "Passionate frontend engineer with strong TS skills.",
        currentStep: 3,
      }),
    );
    const validStep3Restore = renderHook(() => useMultiStepForm());
    expect(validStep3Restore.result.current.currentStep).toBe(3);
    validStep3Restore.unmount();

    // Handles nextStep called while already on step 3 cleanly
    sessionStorage.clear();
    const step3Hook = renderHook(() => useMultiStepForm());
    act(() => {
      step3Hook.result.current.updateField("name", "Mahesh Sharma");
      step3Hook.result.current.updateField("email", "mahesh@example.com");
      step3Hook.result.current.updateField("phone", "9876543210");
    });
    act(() => {
      step3Hook.result.current.nextStep();
    });
    act(() => {
      step3Hook.result.current.updateField("country", "india");
      step3Hook.result.current.updateField("gender", "male");
      step3Hook.result.current.handleSkillToggle("React");
      step3Hook.result.current.updateField("bio", "Long enough bio description");
    });
    act(() => {
      step3Hook.result.current.nextStep();
    });
    expect(step3Hook.result.current.currentStep).toBe(3);
    act(() => {
      expect(step3Hook.result.current.nextStep()).toEqual({
        success: true,
        errors: {},
      });
    });

    // Handles storage read/write exceptions safely
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    const blockedHook = renderHook(() => useMultiStepForm());
    expect(blockedHook.result.current.formData.name).toBe("");
  });
});
