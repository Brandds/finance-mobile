const configuredDomains: string = process.env.EXPO_PUBLIC_LEGAL_DOCUMENTS_DOMAINS ?? "";
const officialDomains = configuredDomains
  .split(",")
  .map(domain => domain.trim().toLowerCase());

function getLegalDocumentUrl(configuredUrl: string | undefined) {
  const url = configuredUrl?.trim();
  // Valida a autoridade explicitamente para evitar diferenças no parser nativo.
  const match = url?.match(/^https:\/\/([a-z0-9.-]+)(?::(\d{1,5}))?(?:[/?#][^\s\\\u0000-\u001f\u007f]*)?$/i);
  if (!match) return undefined;

  const [, hostname, port] = match;
  const labels = hostname.split(".");
  const validHostname = hostname.length <= 253 && labels.length > 1 && labels.every(
    label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
  );
  if (!validHostname || !officialDomains.includes(hostname.toLowerCase())) return undefined;
  if (port && (Number(port) < 1 || Number(port) > 65535)) return undefined;

  return url;
}

const combinedUrl = getLegalDocumentUrl(process.env.EXPO_PUBLIC_LEGAL_DOCUMENTS_URL);

export const legalDocuments = (combinedUrl
  ? [{ title: "Termos de Uso e Política de Privacidade", url: combinedUrl }]
  : [
      { title: "Termos de Uso", url: getLegalDocumentUrl(process.env.EXPO_PUBLIC_TERMS_OF_USE_URL) },
      { title: "Política de Privacidade", url: getLegalDocumentUrl(process.env.EXPO_PUBLIC_PRIVACY_POLICY_URL) },
    ]
).filter((document): document is { title: string; url: string } => document.url !== undefined);
