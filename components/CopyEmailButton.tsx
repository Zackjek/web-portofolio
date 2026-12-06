"use client";

import { useState } from "react";

export default function CopyEmailButton({
  email,
  className = "",
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={className}
      aria-live="polite"
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
    >
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}
