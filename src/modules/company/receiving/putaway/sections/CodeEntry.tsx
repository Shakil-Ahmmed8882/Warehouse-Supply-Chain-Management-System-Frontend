import { ScanBarcode } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CameraScanner } from "@/modules/company/scanner/sections/CameraScanner";

type TCodeFieldProps = {
  label: string;
  placeholder: string;
  error?: string;
  isLoading?: boolean;
  onCode: (code: string) => void;
};

// A code that is typed, or read by a hand scanner: it types and presses Enter.
export function CodeField(props: TCodeFieldProps) {
  const { label, placeholder, error, isLoading, onCode } = props;
  const [code, setCode] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!code.trim()) return;
        onCode(code.trim());
        setCode("");
      }}
    >
      <TextField
        label={label}
        placeholder={placeholder}
        value={code}
        autoComplete="off"
        icon={ScanBarcode}
        error={error}
        onChange={setCode}
        end={
          <BaseButton
            type="submit"
            variant="soft"
            size="sm"
            className="bg-primary-soft text-primary-text hover:bg-primary-soft"
            isLoading={isLoading}
          >
            Check
          </BaseButton>
        }
      />
    </form>
  );
}

// The same field with the camera under it.
export function CodeEntry(props: TCodeFieldProps) {
  const { onCode } = props;
  const latest = useRef(onCode);
  useEffect(() => {
    latest.current = onCode;
  });
  // The camera restarts when its callback changes, so it gets one that never does.
  const scanned = useCallback((value: string) => latest.current(value), []);

  return (
    <div className="flex flex-col gap-3">
      <CodeField {...props} />
      <CameraScanner onCode={scanned} />
    </div>
  );
}
