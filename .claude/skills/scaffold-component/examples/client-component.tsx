"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Props {
  initialValue?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export function ComponentName({ initialValue = 0, onChange, className }: Props) {
  const [value, setValue] = useState(initialValue);

  function handleClick() {
    const newValue = value + 1;
    setValue(newValue);
    onChange?.(newValue);
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700",
        className
      )}
    >
      Count: {value}
    </button>
  );
}