import React from "react";
import { Spinner as InkSpinner } from "@inkjs/ui";

export function LoadingSpinner({ label = "Searching..." }: { label?: string }) {
  return <InkSpinner label={label} />;
}
