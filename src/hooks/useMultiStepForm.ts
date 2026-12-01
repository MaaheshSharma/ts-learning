import { useEffect, useState } from "react";
import { isRecord } from "../utils/validation";

export type FormData = {
  name: string;
  email: string;
  phone: string;
  country: string;
  gender: string;
  skills: string[];
  bio: string;
};

export type FormStep = 1 | 2 | 3;

export type FormErrors = Partial<Record<keyof FormData, string>>;

export const INITIAL_FORM_DATA: FormData = {
  name: "",
  email: "",
  phone: "",
  country: "",
  gender: "",
  skills: [],
  bio: "",
};

type DraftState = {
  formData: FormData;
  currentStep: FormStep;
};

const DRAFT_STORAGE_KEY = "react-ts-learning-checkout-draft";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

const stringOrEmpty = (value: unknown): string =>
  typeof value === "string" ? value : "";

function validateStepData(data: FormData, step: 1 | 2): FormErrors {
  const stepErrors: FormErrors = {};

  if (step === 1) {
    if (!data.name.trim()) {
      stepErrors.name = "Name is required.";
    } else if (data.name.trim().length < 2) {
      stepErrors.name = "Name must be at least 2 characters.";
    }

    if (!data.email.trim()) {
      stepErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      stepErrors.email = "Please enter a valid email address.";
    }

    if (!data.phone.trim()) {
      stepErrors.phone = "Phone number is required.";
    } else if (data.phone.length !== 10) {
      stepErrors.phone = "Phone number must be exactly 10 digits.";
    }
  } else {
    if (!data.country) {
      stepErrors.country = "Please select a country.";
    }

    if (!data.gender) {
      stepErrors.gender = "Please select your gender.";
    }

    if (data.skills.length === 0) {
      stepErrors.skills = "Please select at least one skill.";
    }

    if (!data.bio.trim()) {
      stepErrors.bio = "Please write a short bio.";
    } else if (data.bio.trim().length < 10) {
      stepErrors.bio = "Bio must be at least 10 characters.";
    }
  }

  return stepErrors;
}

function getSafeRestoredStep(
  formData: FormData,
  storedStep: unknown,
): FormStep {
  if (storedStep !== 2 && storedStep !== 3) {
    return 1;
  }

  if (Object.keys(validateStepData(formData, 1)).length > 0) {
    return 1;
  }

  if (
    storedStep === 3 &&
    Object.keys(validateStepData(formData, 2)).length === 0
  ) {
    return 3;
  }

  return 2;
}

function loadDraftState(): DraftState {
  try {
    const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (!saved) {
      return { formData: INITIAL_FORM_DATA, currentStep: 1 };
    }

    const parsed: unknown = JSON.parse(saved);
    if (!isRecord(parsed)) {
      return { formData: INITIAL_FORM_DATA, currentStep: 1 };
    }

    const formData: FormData = {
      name: stringOrEmpty(parsed.name),
      email: stringOrEmpty(parsed.email),
      phone: stringOrEmpty(parsed.phone),
      country: stringOrEmpty(parsed.country),
      gender: stringOrEmpty(parsed.gender),
      skills: Array.isArray(parsed.skills)
        ? parsed.skills.filter((s): s is string => typeof s === "string")
        : [],
      bio: stringOrEmpty(parsed.bio),
    };

    return {
      formData,
      currentStep: getSafeRestoredStep(formData, parsed.currentStep),
    };
  } catch {
    return { formData: INITIAL_FORM_DATA, currentStep: 1 };
  }
}

export function useMultiStepForm() {
  const [draftState, setDraftState] = useState<DraftState>(loadDraftState);
  const { formData, currentStep } = draftState;
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    try {
      if (isSubmitted) {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } else {
        sessionStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({ ...formData, currentStep }),
        );
      }
    } catch {
      // Keep form functional if sessionStorage is unavailable.
    }
  }, [formData, currentStep, isSubmitted]);

  // Type-safe field updater
  const updateField = <K extends keyof FormData>(
    field: K,
    value: FormData[K],
  ) => {
    setDraftState((prev) => ({
      ...prev,
      formData: { ...prev.formData, [field]: value },
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Checkbox array toggle helper
  const handleSkillToggle = (skill: string) => {
    setDraftState((prev) => {
      const skills = prev.formData.skills.includes(skill)
        ? prev.formData.skills.filter((s) => s !== skill)
        : [...prev.formData.skills, skill];
      return {
        ...prev,
        formData: { ...prev.formData, skills },
      };
    });
    if (errors.skills) {
      setErrors((prev) => ({ ...prev, skills: undefined }));
    }
  };

  const nextStep = () => {
    if (currentStep === 1) {
      const step1Errors = validateStepData(formData, 1);
      if (Object.keys(step1Errors).length > 0) {
        setErrors(step1Errors);
        return { success: false, errors: step1Errors };
      }
      setErrors({});
      setDraftState((prev) => ({ ...prev, currentStep: 2 }));
      return { success: true, errors: {} };
    }

    if (currentStep === 2) {
      const step2Errors = validateStepData(formData, 2);
      if (Object.keys(step2Errors).length > 0) {
        setErrors(step2Errors);
        return { success: false, errors: step2Errors };
      }
      setErrors({});
      setDraftState((prev) => ({ ...prev, currentStep: 3 }));
      return { success: true, errors: {} };
    }

    return { success: true, errors: {} };
  };

  const prevStep = () => {
    setErrors({});
    if (currentStep > 1) {
      setDraftState((prev) => ({
        ...prev,
        currentStep: (prev.currentStep - 1) as FormStep,
      }));
    }
  };

  const submitForm = () => {
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setDraftState({ formData: INITIAL_FORM_DATA, currentStep: 1 });
    setErrors({});
    setIsSubmitted(false);
  };

  return {
    formData,
    errors,
    currentStep,
    isSubmitted,
    updateField,
    handleSkillToggle,
    nextStep,
    prevStep,
    submitForm,
    resetForm,
  };
}
