import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/utils/classNames";

interface WishlistButtonProps {
  className?: string;
}

/** Tombol hati favorit; status disimpan lokal pada komponen. */
export function WishlistButton({ className }: WishlistButtonProps) {
  const { showToast } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleToggle = () => {
    const next = !isWishlisted;
    setIsWishlisted(next);
    showToast(next ? "Ditambahkan ke daftar favorit anabul!" : "Dihapus dari produk tersimpan.");
  };

  return (
    <button
      type="button"
      aria-label={isWishlisted ? "Hapus dari favorit" : "Tambahkan ke favorit"}
      aria-pressed={isWishlisted}
      onClick={handleToggle}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-lowest/80 backdrop-blur transition-colors hover:text-primary",
        isWishlisted ? "text-primary" : "text-outline",
        className,
      )}
    >
      <Icon name="favorite" filled={isWishlisted} className="text-lg" />
    </button>
  );
}
