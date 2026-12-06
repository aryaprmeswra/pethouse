import { useCallback, useRef, useState, type ChangeEvent } from "react";

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** State form berbasis string dengan helper `bind` untuk input/select/textarea. */
export function useFormFields<T extends Record<string, string>>(initialValues: T) {
  const initialValuesRef = useRef(initialValues);
  const [values, setValues] = useState<T>(initialValues);

  const setField = useCallback(<K extends keyof T>(name: K, value: T[K]) => {
    setValues((previous) => ({ ...previous, [name]: value }));
  }, []);

  const bind = <K extends keyof T & string>(name: K) => ({
    name,
    value: values[name],
    onChange: (event: ChangeEvent<FieldElement>) => setField(name, event.target.value as T[K]),
  });

  const reset = useCallback(() => setValues(initialValuesRef.current), []);

  return { values, setField, bind, reset };
}
