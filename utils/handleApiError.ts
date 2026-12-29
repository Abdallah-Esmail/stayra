// No "use client" here: this file can be imported from both server and client code.
// react-hot-toast is NOT imported at the top level, so it never becomes a
// client reference on the server. It is loaded only in the browser, on demand.

const extractMessages = (value: unknown): string[] => {
  if (!value) return [];
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(extractMessages);
  if (typeof value === "object") {
    const v = value as Record<string, unknown>;
    return extractMessages(v.msg ?? v.message);
  }
  return [];
};

/** Pure function: works anywhere (server or client). Returns the messages. */
export const getApiErrorMessages = (
  err: unknown,
  fallbackMessage = "Something went wrong",
): string[] => {
  const e = err as {
    status?: number | string;
    data?: unknown;
    message?: string;
  };

  let messages: string[] = [];

  if (e?.status === "FETCH_ERROR") {
    messages = ["Server connection failed"];
  } else if (e?.status === "TIMEOUT_ERROR") {
    messages = ["Request timed out, please try again"];
  } else if (e?.status === "PARSING_ERROR") {
    messages = [fallbackMessage];
  } else {
    const data = e?.data as { errors?: unknown; message?: unknown } | string;
    messages =
      typeof data === "string"
        ? [data]
        : [...extractMessages(data?.errors), ...extractMessages(data?.message)];
    if (messages.length === 0) messages = extractMessages(e?.message);
  }

  // Remove duplicates and fall back if nothing was found
  const unique = [...new Set(messages)];
  return unique.length ? unique : [fallbackMessage];
};

/**
 * Callable from server or client.
 * - Browser: shows a toast for each message.
 * - Server: logs the messages (a toast can't be shown from the server).
 * Returns the messages so server code can pass them to the client.
 */
export const handleApiError = (
  err: unknown,
  fallbackMessage = "Something went wrong",
): string[] => {
  const messages = getApiErrorMessages(err, fallbackMessage);

  if (typeof window === "undefined") {
    console.error("[API error]", messages);
    return messages;
  }

  import("react-hot-toast").then(({ default: toast }) => {
    messages.forEach((m) => toast.error(m));
  });

  return messages;
};
