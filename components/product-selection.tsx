"use client";
import { useMemo, useSyncExternalStore } from "react";
import { orderedProducts, type ProductId } from "@/lib/product-order";

type Selection = {
  selected: ProductId | null;
  /** Bumps on every pick, so choosing the same product again still restarts. */
  request: number;
};

const initial: Selection = { selected: null, request: 0 };
let selection = initial;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function selectProduct(id: ProductId) {
  selection = { selected: id, request: selection.request + 1 };
  listeners.forEach((listener) => listener());
}

export function useProductSelection() {
  return useSyncExternalStore(subscribe, () => selection, () => initial);
}

export function useOrderedProducts() {
  const { selected } = useProductSelection();
  return useMemo(() => orderedProducts(selected), [selected]);
}

/** Puts a product first and takes the visitor to its description. */
export function ProductLink({
  id,
  className,
  children,
}: {
  id: ProductId;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={className}
      href="#solutions"
      onClick={(e) => {
        e.preventDefault();
        selectProduct(id);
      }}
    >
      {children}
    </a>
  );
}
