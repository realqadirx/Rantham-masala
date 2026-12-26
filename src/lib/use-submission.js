"use client";

import { useEffect, useRef, useState } from "react";

const TIMEOUT_MS = 45_000;
const IDLE = { status: "idle", code: "", message: "", errors: {} };

async function postJson(url, data) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const result = await response.json();
    return { ...result, ok: response.ok && (result.ok === true || result.success === true) };
  } catch {
    return {
      ok: false,
      code: "NETWORK",
      message: "We couldn’t reach our server. Check your connection and try again.",
    };
  }
}

/**
 * Sends a form to a route handler and tracks its state:
 * "idle" → "sending" → "sent" or "failed". "sent" is only set when the server says so.
 */
export function useSubmission(url) {
  const openedAt = useRef(0);
  const [state, setState] = useState(IDLE);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function submit(fields) {
    setState({ ...IDLE, status: "sending" });
    const result = await postJson(url, { ...fields, filledFor: Date.now() - openedAt.current });
    setState({
      status: result.ok ? "sent" : "failed",
      code: result.code ?? "",
      message: result.message ?? "",
      errors: result.errors ?? {},
    });
    return result;
  }

  const fail = (errors, message = "") => setState({ ...IDLE, status: "failed", errors, message });

  const clearError = (name) =>
    setState((current) =>
      current.errors[name] ? { ...current, errors: { ...current.errors, [name]: undefined } } : current,
    );

  return { ...state, submit, fail, clearError };
}
