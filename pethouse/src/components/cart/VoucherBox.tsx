import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import { VOUCHERS } from "@/data/checkout";
import type { Voucher } from "@/types";

interface VoucherBoxProps {
  appliedVoucher: Voucher | null;
  onApply: (code: string) => boolean;
  onRemove: () => void;
}

export function VoucherBox({ appliedVoucher, onApply, onRemove }: VoucherBoxProps) {
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const applyCode = (candidate: string) => {
    if (onApply(candidate)) {
      setCode("");
      setErrorMessage("");
    } else {
      setErrorMessage("Kode voucher tidak ditemukan. Periksa kembali kode Anda.");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!code.trim()) {
      setErrorMessage("Masukkan kode voucher terlebih dahulu.");
      return;
    }
    applyCode(code);
  };

  if (appliedVoucher) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl bg-secondary-container p-3 text-on-secondary-container">
        <div className="flex items-center gap-2">
          <Icon name="sell" className="text-xl" />
          <div>
            <p className="text-body-bold">{appliedVoucher.code}</p>
            <p className="text-label-md">{appliedVoucher.description}</p>
          </div>
        </div>
        <button type="button" onClick={onRemove} className="text-label-md font-bold hover:underline">
          Lepas
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-space-sm">
      <form onSubmit={handleSubmit} className="flex items-start gap-2">
        <div className="flex-1">
          <TextInput
            variant="muted"
            aria-label="Kode voucher"
            placeholder="Masukkan kode voucher"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="uppercase"
          />
        </div>
        <Button type="submit" size="sm" variant="tonal" className="py-2.5">
          Pakai
        </Button>
      </form>
      {errorMessage && (
        <p role="alert" className="text-label-md text-error">
          {errorMessage}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {VOUCHERS.map((voucher) => (
          <button
            key={voucher.code}
            type="button"
            onClick={() => applyCode(voucher.code)}
            className="rounded-full border border-dashed border-outline-variant px-3 py-1 text-label-md text-on-surface-variant transition-colors hover:border-primary hover:text-primary"
          >
            <span className="font-bold">{voucher.code}</span> · {voucher.description}
          </button>
        ))}
      </div>
    </div>
  );
}
