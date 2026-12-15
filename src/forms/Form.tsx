'use client';

import React from 'react';
import { FormProvider, useForm, type FieldValues, type SubmitHandler, type UseFormProps, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
// zod/v4/core: the types zod 4 and zod 3.25+ both ship (the vendored zod of the fronts is 3.25), and the
// ones `zodResolver` of @hookform/resolvers 7 types its zod 4 overload with.
import type * as z from 'zod/v4/core';

export interface FormProps<T extends FieldValues, TOutput extends FieldValues = T> extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  /** The form returned by `useZodForm` (or `useForm`). */
  form: UseFormReturn<T, unknown, TOutput>;
  /** Receives the values parsed by the schema (its output). */
  onSubmit: SubmitHandler<TOutput>;
  children: React.ReactNode;
}

/**
 * A react-hook-form `FormProvider` around a native form (MAIR-608). Validation
 * runs through the zod schema of `useZodForm`; browser validation bubbles are
 * disabled so that every message goes through the fields' `error` prop.
 */
export function Form<T extends FieldValues, TOutput extends FieldValues = T>({ form, onSubmit, children, noValidate = true, ...props }: FormProps<T, TOutput>) {
  return (
    <FormProvider {...form}>
      <form {...props} noValidate={noValidate} onSubmit={form.handleSubmit(onSubmit)}>
        {children}
      </form>
    </FormProvider>
  );
}

/** `useForm` with a zod schema as resolver; fields validate once touched, then on every change. */
export function useZodForm<Input extends FieldValues, Output extends FieldValues = Input>(
  schema: z.$ZodType<Output, Input>,
  options: Omit<UseFormProps<Input, unknown, Output>, 'resolver'> = {},
): UseFormReturn<Input, unknown, Output> {
  return useForm<Input, unknown, Output>({ mode: 'onTouched', ...options, resolver: zodResolver(schema) });
}
