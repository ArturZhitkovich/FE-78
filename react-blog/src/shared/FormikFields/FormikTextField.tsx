import { TextField, type TextFieldProps } from "@mui/material"
import { useFormikContext, type FormikProps } from "formik";

type FormikTextFieldProps<T> = Omit<
  TextFieldProps,
  'name' | 'value' | 'onChange' | 'onBlur' | 'error'
> & {
  name: string;
  // formik: FormikProps<T>;
};

export const FormikTextField = <T extends Record<string, any>>({ 
  name,
  id,
  helperText,
  ...props
 }: FormikTextFieldProps <T>) => {
  const formik = useFormikContext();
  const isError = Boolean(formik.touched[name] && formik.errors[name]);
  const errorMessage = isError ? String(formik.errors[name]) : undefined;
  
  return (
    <TextField
      id={id ?? name}
      name={name}
      value={formik.values[name] ?? ''}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      error={isError}
      helperText={errorMessage || helperText}
      {...props}
    />
  )
}