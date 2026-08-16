import { type HTMLAttributes } from "react";

type PageContainerProps = HTMLAttributes<HTMLDivElement>;

// Single source of truth for page width, centering, and horizontal padding.
// Introduced in Milestone 17 to fix two related bugs: (1) Tasks/CheckIns/
// Friends used `max-w-2xl` with no `mx-auto`, so they hugged the left edge
// on wide screens; (2) `Layout`'s `<main>` applied horizontal padding via
// `p-6`, which would have doubled up with a naive per-page container. `main`
// now only supplies vertical padding (`py-6`) and this component supplies
// everything horizontal, applied once, in one place.
export function PageContainer({ className = "", ...props }: PageContainerProps) {
  return (
    <div
      className={`w-full max-w-3xl mx-auto px-4 sm:px-6 ${className}`}
      {...props}
    />
  );
}
