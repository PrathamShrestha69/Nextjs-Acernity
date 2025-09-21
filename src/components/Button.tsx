"use client";
import React from "react";
import { Button } from "./ui/moving-border";

export function MovingBorderDemo({ text }: { text: string }) {
  return (
    <div>
      <Button
        borderRadius="1.75rem"
        className="bg-black dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800"
      >
        {text}
      </Button>
    </div>
  );
}
