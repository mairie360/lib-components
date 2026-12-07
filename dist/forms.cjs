"use strict";Object.defineProperty(exports, "__esModule", {value: true});"use client";
"use client";

// src/forms/Form.tsx
var _reacthookform = require('react-hook-form');
var _zod = require('@hookform/resolvers/zod');
var _jsxruntime = require('react/jsx-runtime');
function Form({ form, onSubmit, children, noValidate = true, ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _reacthookform.FormProvider, { ...form, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "form", { ...props, noValidate, onSubmit: form.handleSubmit(onSubmit), children }) });
}
function useZodForm(schema, options = {}) {
  return _reacthookform.useForm.call(void 0, { mode: "onTouched", ...options, resolver: _zod.zodResolver.call(void 0, schema) });
}

// src/forms/FormField.tsx


function fieldErrorMessage(error) {
  if (!error) return void 0;
  if (typeof error.message === "string" && error.message) return error.message;
  const nested = Object.values(error).find((entry) => entry && typeof entry === "object" && "message" in entry);
  return nested == null ? void 0 : nested.message;
}
function FormField({ name, control, render }) {
  const context = _reacthookform.useFormContext.call(void 0, );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _reacthookform.Controller,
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





exports.Form = Form; exports.FormField = FormField; exports.fieldErrorMessage = fieldErrorMessage; exports.useZodForm = useZodForm;
//# sourceMappingURL=forms.cjs.map