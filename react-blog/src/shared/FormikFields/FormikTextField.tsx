import { TextField, type TextFieldProps } from "@mui/material"
import { getIn, useFormikContext } from "formik";

type FormikTextFieldProps = Omit<
  TextFieldProps,
  'name' | 'value' | 'onChange' | 'onBlur' | 'error'
> & {
  name: string;
};

export const FormikTextField = ({
  name,
  id,
  helperText,
  ...props
 }: FormikTextFieldProps) => {
  const formik = useFormikContext<Record<string, unknown>>();
  // getIn понимает и вложенные имена вида "author.name"
  const touched = getIn(formik.touched, name);
  const error = getIn(formik.errors, name);
  const isError = Boolean(touched && error);
  const errorMessage = isError ? String(error) : undefined;

  return (
    <TextField
      id={id ?? name}
      name={name}
      value={getIn(formik.values, name) ?? ''}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      error={isError}
      helperText={errorMessage || helperText}
      {...props}
    />
  )
}
