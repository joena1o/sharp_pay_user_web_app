"use client";

import { useState } from "react";

type AssetIconProps = {
  name: string;
  size?: number;
  className?: string;
};

/** Renders a design asset from public/web without leaking asset paths into features. */
export function AssetIcon({ name, size = 24, className = "figma-icon" }: AssetIconProps) {
  const [copied, setCopied] = useState(false);

  if (name === "copy") {
    const copyAccount = async () => {
      const value = "8012345678";
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
      else {
        const field = document.createElement("textarea");
        field.value = value;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    };

    return (
      <>
        <button className="account-copy-button" type="button" aria-label="Copy account number" onClick={copyAccount}>
          <img className={className} src="/web/copy.svg" alt="" width={size} height={size} aria-hidden="true" />
        </button>
        {copied && <span className="copy-toast" role="status">Account number copied</span>}
      </>
    );
  }

  return (
    <img
      className={className}
      src={`/web/${name}.svg`}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}

