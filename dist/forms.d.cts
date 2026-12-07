import React__default from 'react';
import { FieldValues, UseFormReturn, SubmitHandler, UseFormProps, FieldPath, Control, FieldError } from 'react-hook-form';
import { z } from 'zod';

interface FormProps<T extends FieldValues> extends Omit<React__default.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
    /** The form returned by `useZodForm` (or `useForm`). */
    form: UseFormReturn<T>;
    onSubmit: SubmitHandler<T>;
    children: React__default.ReactNode;
}
/**
 * A react-hook-form `FormProvider` around a native form (MAIR-608). Validation
 * runs through the zod schema of `useZodForm`; browser validation bubbles are
 * disabled so that every message goes through the fields' `error` prop.
 */
declare function Form<T extends FieldValues>({ form, onSubmit, children, noValidate, ...props }: FormProps<T>): React__default.JSX.Element;
/** `useForm` with a zod schema as resolver; fields validate once touched, then on every change. */
declare function useZodForm<Schema extends z.ZodTypeAny>(schema: Schema, options?: Omit<UseFormProps<z.input<Schema>>, 'resolver'>): UseFormReturn<z.input<Schema>, any, z.input<Schema>>;

interface FormFieldRenderProps<Value> {
    name: string;
    value: Value;
    onChange: (value: Value | React__default.ChangeEvent<HTMLElement>) => void;
    onBlur: () => void;
    /** Callback ref, assignable to any field element (input, select, textarea, button). */
    ref: React__default.RefCallback<HTMLElement>;
    /** The zod message of the field, ready for the field component's `error` prop. */
    error?: string;
    disabled?: boolean;
}
interface FormFieldProps<T extends FieldValues, Name extends FieldPath<T>> {
    name: Name;
    /** Only needed outside a `Form` (no provider in scope). */
    control?: Control<T>;
    /** Renders a lib field with the wired props, e.g. `({ error, ...field }) => <EmailField {...field} error={error} />`. */
    render: (field: FormFieldRenderProps<T[Name]>) => React__default.ReactElement;
}
/** First message of a react-hook-form error (nested errors report their root message). */
declare function fieldErrorMessage(error: FieldError | undefined): string | undefined;
/**
 * Binds one lib field to a form value (MAIR-608): value, change, blur, ref and
 * the zod error message, so the field renders exactly as in Figma without
 * knowing react-hook-form.
 */
declare function FormField<T extends FieldValues, Name extends FieldPath<T>>({ name, control, render }: FormFieldProps<T, Name>): React__default.JSX.Element;

export { Form, FormField, type FormFieldProps, type FormFieldRenderProps, type FormProps, fieldErrorMessage, useZodForm };
