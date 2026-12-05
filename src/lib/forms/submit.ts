export type FormKind = "newsletter" | "contact";

export interface SubmitFormPayload {
  kind: FormKind;
  email: string;
  name?: string;
  subject?: string;
  message?: string;
  source?: string;
  toolSlug?: string;
  botcheck?: string;
}

export interface SubmitFormResult {
  ok: boolean;
  provider: "web3forms" | "endpoint" | "unconfigured";
  error?: string;
}

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const DEFAULT_WEB3FORMS_KEY = "fa2d73ee-5dee-434c-b689-6301816fe29d";

export interface ResolvedBackend {
  provider: "web3forms" | "endpoint" | "unconfigured";
  url?: string;
  accessKey?: string;
}

/**
 * Resolves the active static-compatible form backend from public env vars.
 * Supports custom endpoints (Formspree, Brevo, Cloudflare Worker) or Web3Forms.
 */
export function resolveFormBackend(kind: FormKind): ResolvedBackend {
  const customEndpoint =
    kind === "newsletter"
      ? process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT?.trim()
      : process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();

  if (customEndpoint) {
    return { provider: "endpoint", url: customEndpoint };
  }

  const specificKey =
    kind === "newsletter"
      ? process.env.NEXT_PUBLIC_WEB3FORMS_NEWSLETTER_KEY?.trim()
      : process.env.NEXT_PUBLIC_WEB3FORMS_CONTACT_KEY?.trim();
  const sharedEnv = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const sharedKey = sharedEnv !== undefined ? sharedEnv.trim() : DEFAULT_WEB3FORMS_KEY;
  const accessKey = specificKey || sharedKey;

  if (accessKey) {
    return { provider: "web3forms", url: WEB3FORMS_URL, accessKey };
  }

  return { provider: "unconfigured" };
}

/**
 * Submits newsletter or contact form payloads to the configured free backend.
 */
export async function submitForm(
  payload: SubmitFormPayload,
  fetchImpl: typeof fetch = fetch
): Promise<SubmitFormResult> {
  // Silently succeed if a bot filled the hidden honeypot field
  if (payload.botcheck && payload.botcheck.trim().length > 0) {
    return { ok: true, provider: "web3forms" };
  }

  const backend = resolveFormBackend(payload.kind);
  if (backend.provider === "unconfigured" || !backend.url) {
    return {
      ok: false,
      provider: "unconfigured",
      error: "Submission service is not configured yet. Please email support@calcdial.com directly.",
    };
  }

  const subjectLine =
    payload.kind === "newsletter"
      ? `CalcDial Fee Alert Signup (${payload.source || "site"})`
      : `[CalcDial Contact] ${payload.subject || "General Inquiry"}`;

  const body =
    backend.provider === "web3forms"
      ? {
          access_key: backend.accessKey,
          from_name: "CalcDial",
          subject: subjectLine,
          email: payload.email.trim(),
          ...(payload.name ? { name: payload.name.trim() } : {}),
          ...(payload.message ? { message: payload.message.trim() } : {}),
          ...(payload.source ? { source: payload.source } : {}),
          ...(payload.toolSlug ? { tool_slug: payload.toolSlug } : {}),
          botcheck: "",
        }
      : {
          kind: payload.kind,
          subject: subjectLine,
          email: payload.email.trim(),
          ...(payload.name ? { name: payload.name.trim() } : {}),
          ...(payload.message ? { message: payload.message.trim() } : {}),
          ...(payload.source ? { source: payload.source } : {}),
          ...(payload.toolSlug ? { tool_slug: payload.toolSlug } : {}),
        };

  try {
    const response = await fetchImpl(backend.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      ok?: boolean;
      message?: string;
      error?: string;
    } | null;

    if (!response.ok || (backend.provider === "web3forms" && data && data.success === false)) {
      return {
        ok: false,
        provider: backend.provider,
        error: data?.message || data?.error || "Could not send right now. Please try again.",
      };
    }

    return { ok: true, provider: backend.provider };
  } catch {
    return {
      ok: false,
      provider: backend.provider,
      error: "Network error while sending. Please check your connection or email support@calcdial.com.",
    };
  }
}

export function buildMailtoFallbackUrl(payload: {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}): string {
  const subject = encodeURIComponent(payload.subject || "CalcDial Inquiry");
  const lines = [
    payload.name ? `Name: ${payload.name}` : "",
    payload.email ? `Reply-To: ${payload.email}` : "",
    "",
    payload.message || "",
  ]
    .filter((l, i, arr) => l !== "" || (i > 0 && arr[i - 1] !== ""))
    .join("\n");
  return `mailto:support@calcdial.com?subject=${subject}&body=${encodeURIComponent(lines)}`;
}
