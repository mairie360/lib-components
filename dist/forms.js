"use client";
"use client";

// src/forms/Form.tsx
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jsx } from "react/jsx-runtime";
function Form({ form, onSubmit, children, noValidate = true, ...props }) {
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsx("form", { ...props, noValidate, onSubmit: form.handleSubmit(onSubmit), children }) });
}
function useZodForm(schema, options = {}) {
  return useForm({ mode: "onTouched", ...options, resolver: zodResolver(schema) });
}

// src/forms/FormField.tsx
import { Controller, useFormContext } from "react-hook-form";
import { jsx as jsx2 } from "react/jsx-runtime";
function fieldErrorMessage(error) {
  if (!error) return void 0;
  if (typeof error.message === "string" && error.message) return error.message;
  const nested = Object.values(error).find((entry) => entry && typeof entry === "object" && "message" in entry);
  return nested == null ? void 0 : nested.message;
}
function FormField({ name, control, render }) {
  const context = useFormContext();
  return /* @__PURE__ */ jsx2(
    Controller,
    {
      name,
      control: control != null ? control : context.control,
      render: ({ field, fieldState }) => render({
        name: field.name,
        value: field.value,
        onChange: field.onChange,
        onBlur: field.onBlur,
        ref: field.ref,
        disabled: field.disabled,
        error: fieldErrorMessage(fieldState.error)
      })
    }
  );
}
export {
  Form,
  FormField,
  fieldErrorMessage,
  useZodForm
};
//# sourceMappingURL=forms.js.map