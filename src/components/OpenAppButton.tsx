import { useState } from "react";
import { devrunApi } from "../lib/devrunApi";

interface OpenAppButtonProps {
  projectId: string;
  serviceName: string;
  id?: string;
  className: string;
  label?: string;
  onOpen?: () => Promise<void>;
}

export function OpenAppButton({ projectId, serviceName, id, className, label, onOpen }: OpenAppButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function open() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      if (onOpen) await onOpen();
      else await devrunApi.openApp(projectId, serviceName);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Failed to open app");
    } finally {
      setPending(false);
    }
  }

  return <>
    <button id={id} type="button" className={className} aria-label={label} disabled={pending} onClick={() => { void open(); }}>
      Open app <span aria-hidden="true">↗</span>
    </button>
    {error && <span className="service-error" role="alert">{error}</span>}
  </>;
}
