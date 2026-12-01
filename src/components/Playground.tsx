import { useRef, useState, type RefObject } from "react";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { RadioGroup } from "./ui/RadioGroup";
import { CheckboxGroup } from "./ui/CheckboxGroup";
import { Textarea } from "./ui/Textarea";
import { Stepper, type StepItem } from "./ui/Stepper";
import { useMultiStepForm, type FormData } from "../hooks/useMultiStepForm";
import { Link } from "react-router-dom";
import { useOrders } from "../context/OrderContext";
import { useCart } from "../context/CartContext";
import { COUNTRY_OPTIONS, getCountryLabel } from "../utils/countries";
import { formatPrice } from "../utils/formatPrice";

const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const SKILL_OPTIONS = [
  { value: "React", label: "React" },
  { value: "TypeScript", label: "TypeScript" },
  { value: "Next.js", label: "Next.js" },
  { value: "Tailwind CSS", label: "Tailwind CSS" },
];

const FORM_STEPS: StepItem[] = [
  { number: 1, label: "Personal" },
  { number: 2, label: "Profile" },
  { number: 3, label: "Review" },
];

export default function Playground() {
  const { placeOrder } = useOrders();
  const { cartState, subtotal, totalItemCount, dispatch: cartDispatch } =
    useCart();
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const {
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
  } = useMultiStepForm();

  // Focus jump refs for error accessibility
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const genderRef = useRef<HTMLInputElement>(null);
  const skillsRef = useRef<HTMLInputElement>(null);
  const bioRef = useRef<HTMLTextAreaElement>(null);

  const focusOrder: {
    field: keyof FormData;
    ref: RefObject<HTMLElement | null>;
  }[] = [
    { field: "name", ref: nameInputRef },
    { field: "email", ref: emailInputRef },
    { field: "phone", ref: phoneInputRef },
    { field: "country", ref: countryRef },
    { field: "gender", ref: genderRef },
    { field: "skills", ref: skillsRef },
    { field: "bio", ref: bioRef },
  ];

  const handleNext = () => {
    const result = nextStep();
    if (!result.success) {
      const firstInvalid = focusOrder.find(({ field }) =>
        Boolean(result.errors[field]),
      );
      firstInvalid?.ref.current?.focus();
    }
  };

  const handleConfirmOrder = () => {
    const orderId = `ORD-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    // 1. Order create karke context me bhejo
    placeOrder({
      id: orderId,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      items: [...cartState.items],
      totalAmount: subtotal,
      status: "Pending",
      customer: {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        country: formData.country,
      },
    });

    // 2. Order ID state me save karo
    setPlacedOrderId(orderId);

    // 3. Cart ko empty kar do!
    cartDispatch({ type: "CLEAR_CART" });

    // 4. Form wizard submit karo
    submitForm();
  };

  return (
    <div className="mx-auto max-w-lg p-6 sm:p-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <h2 className="text-xl font-bold text-slate-900">
            Multi-Step Registration Wizard
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Powered by reusable UI primitives & custom{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-indigo-600 font-mono">
              useMultiStepForm
            </code>{" "}
            hook.
          </p>
        </div>

        {isSubmitted ? (
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center text-emerald-900">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <svg
                aria-hidden="true"
                className="h-6 w-6 stroke-current stroke-2"
                fill="none"
                viewBox="0 0 24 24"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-emerald-900">
              Order Placed Successfully!
            </h3>

            {placedOrderId && (
              <p className="mt-2 text-sm font-medium text-emerald-800">
                Order ID:{" "}
                <span className="rounded bg-emerald-200/60 px-2 py-0.5 font-mono font-bold text-emerald-900">
                  {placedOrderId}
                </span>
              </p>
            )}

            <p className="mt-2 text-xs text-emerald-700">
              Thank you, <strong>{formData.name}</strong>. A confirmation has
              been sent to <strong>{formData.email}</strong>.
            </p>

            <div className="mt-5 flex flex-col sm:flex-row gap-2 justify-center">
              <Link
                to="/orders"
                className="inline-block rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-800"
              >
                📦 View Order in History →
              </Link>
              <button
                type="button"
                onClick={() => {
                  setPlacedOrderId(null);
                  resetForm();
                }}
                className="inline-block rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition"
              >
                Place another order
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Step Progress Bar */}
            <Stepper steps={FORM_STEPS} currentStep={currentStep} />

            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              autoComplete="off"
            >
              {/* STEP 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Step 1: Personal Details
                    </h3>
                    <p className="text-xs text-slate-500">
                      Please enter your contact details.
                    </p>
                  </div>

                  <Input
                    inputRef={nameInputRef}
                    id="user-name"
                    label="Your Name"
                    type="text"
                    placeholder="e.g. Mahesh Sharma"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    error={errors.name}
                  />

                  <Input
                    inputRef={emailInputRef}
                    id="user-email"
                    label="Email Address"
                    type="email"
                    placeholder="e.g. mahesh@example.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    error={errors.email}
                  />

                  <Input
                    inputRef={phoneInputRef}
                    id="user-phone"
                    label="Phone Number"
                    type="tel"
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => {
                      const digitsOnly = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      updateField("phone", digitsOnly);
                    }}
                    error={errors.phone}
                  />

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
                    >
                      Next Step: Profile Details →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Profile & Preferences */}
              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Step 2: Profile & Preferences
                    </h3>
                    <p className="text-xs text-slate-500">
                      Tell us about your background, skills, and bio.
                    </p>
                  </div>

                  <Select
                    id="user-country"
                    label="Select Country"
                    options={COUNTRY_OPTIONS}
                    value={formData.country}
                    onChange={(val) => updateField("country", val)}
                    error={errors.country}
                    selectRef={countryRef}
                  />

                  <RadioGroup
                    label="Gender"
                    name="gender"
                    options={GENDER_OPTIONS}
                    selected={formData.gender}
                    onChange={(val) => updateField("gender", val)}
                    error={errors.gender}
                    radioRef={genderRef}
                  />

                  <CheckboxGroup
                    label="Skills (Select all that apply)"
                    options={SKILL_OPTIONS}
                    selected={formData.skills}
                    onChange={handleSkillToggle}
                    error={errors.skills}
                    checkboxRef={skillsRef}
                  />

                  <Textarea
                    id="user-bio"
                    label="Bio"
                    rows={3}
                    maxLength={200}
                    value={formData.bio}
                    onChange={(e) => updateField("bio", e.target.value)}
                    placeholder="Tell us a little about yourself..."
                    error={errors.bio}
                    textareaRef={bioRef}
                  />

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
                    >
                      Review Details →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Review & Confirmation */}
              {currentStep === 3 && (
                <div className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Step 3: Review & Confirm
                    </h3>
                    <p className="text-xs text-slate-500">
                      Please double-check your information before submitting.
                    </p>
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs">
                    <div className="flex justify-between gap-4 border-b border-slate-200/80 pb-2">
                      <span className="shrink-0 font-medium text-slate-500">
                        Full Name
                      </span>
                      <span className="min-w-0 wrap-break-word text-right font-semibold text-slate-900">
                        {formData.name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-slate-200/80 pb-2">
                      <span className="shrink-0 font-medium text-slate-500">
                        Email
                      </span>
                      <span className="min-w-0 break-all text-right font-semibold text-slate-900">
                        {formData.email}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-slate-200/80 pb-2">
                      <span className="shrink-0 font-medium text-slate-500">
                        Phone
                      </span>
                      <span className="font-semibold text-slate-900">
                        {formData.phone}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-slate-200/80 pb-2">
                      <span className="shrink-0 font-medium text-slate-500">
                        Country
                      </span>
                      <span className="font-semibold text-slate-900">
                        {getCountryLabel(formData.country)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-slate-200/80 pb-2">
                      <span className="shrink-0 font-medium text-slate-500">
                        Gender
                      </span>
                      <span className="font-semibold text-slate-900 capitalize">
                        {formData.gender}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 pb-2">
                      <span className="block shrink-0 font-medium text-slate-500">
                        Skills
                      </span>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {formData.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700 ring-1 ring-indigo-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="mb-1 block font-medium text-slate-500">
                        Bio
                      </span>
                      <p className="wrap-break-word rounded-lg border border-slate-200 bg-white p-2.5 italic text-slate-700">
                        "{formData.bio}"
                      </p>
                    </div>
                  </div>

                  {cartState.items.length === 0 ? (
                    <div
                      role="alert"
                      className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900"
                    >
                      <p className="font-semibold">
                        Your cart is currently empty.
                      </p>
                      <p className="mt-1 text-amber-800">
                        Please add at least one product before placing an order.
                      </p>
                      <Link
                        to="/"
                        className="mt-2 inline-block font-semibold text-indigo-700 underline hover:text-indigo-900"
                      >
                        ← Browse Catalogue
                      </Link>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs">
                      <div className="mb-2 flex items-center justify-between border-b border-slate-200/80 pb-2">
                        <span className="font-semibold text-slate-700">
                          Order Summary ({totalItemCount}{" "}
                          {totalItemCount === 1 ? "item" : "items"})
                        </span>
                        <span className="text-sm font-extrabold text-slate-900">
                          {formatPrice(subtotal)}
                        </span>
                      </div>
                      <ul className="space-y-1 text-slate-600">
                        {cartState.items.map((item) => (
                          <li key={item.id} className="flex justify-between">
                            <span>
                              {item.name} × {item.quantity}
                            </span>
                            <span className="font-medium text-slate-800">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      ← Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmOrder}
                      disabled={cartState.items.length === 0}
                      className="flex-1 rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ✓ Confirm & Place Order
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
