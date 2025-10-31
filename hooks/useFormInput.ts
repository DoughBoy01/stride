import { useState, useCallback } from 'react';

type ValidationFunction = (value: string) => string | null;

export function useFormInput(initialValue: string = '', validationFn?: ValidationFunction) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const onChange = useCallback((text: string) => {
    setValue(text);
    if (touched && validationFn) {
      setError(validationFn(text));
    }
  }, [touched, validationFn]);

  const onBlur = useCallback(() => {
    setTouched(true);
    if (validationFn) {
      setError(validationFn(value));
    }
  }, [value, validationFn]);

  const reset = useCallback(() => {
    setValue(initialValue);
    setError(null);
    setTouched(false);
  }, [initialValue]);

  return {
    value,
    error,
    touched,
    onChange,
    onBlur,
    reset,
    setValue,
  };
}