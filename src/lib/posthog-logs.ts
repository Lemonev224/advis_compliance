import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { SeverityNumber, type AnyValueMap, type Logger } from "@opentelemetry/api-logs";
import { resourceFromAttributes } from "@opentelemetry/resources";

// Server-side only. A dedicated logger that exports only the lines written through serverLog()
// to PostHog Logs. The app's existing loggers and console output are not touched.
// To export the app's existing logs too, register this provider globally with
// `logs.setGlobalLoggerProvider(provider)` from '@opentelemetry/api-logs' in src/instrumentation.ts register().

const SERVICE_NAME = "advisorly-site";

let provider: LoggerProvider | null | undefined;
let logger: Logger | null = null;

function getProvider(): LoggerProvider | null {
  if (provider !== undefined) return provider;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();
  const missing = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : !host ? "NEXT_PUBLIC_POSTHOG_HOST" : null;
  if (missing || !token || !host) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`
      );
    }
    provider = null;
    return provider;
  }

  try {
    provider = new LoggerProvider({
      resource: resourceFromAttributes({ "service.name": SERVICE_NAME }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
        }),
      ],
    });
    // Take the logger from the provider we built, not from the global logs API.
    logger = provider.getLogger(SERVICE_NAME);
  } catch {
    provider = null;
  }
  return provider;
}

// Emits a log line and returns immediately. Never throws and never waits on delivery.
export function serverLog(
  severity: "info" | "warn" | "error",
  body: string,
  attributes: AnyValueMap = {}
): void {
  try {
    if (!getProvider() || !logger) return;
    logger.emit({
      body,
      severityNumber:
        severity === "error" ? SeverityNumber.ERROR : severity === "warn" ? SeverityNumber.WARN : SeverityNumber.INFO,
      severityText: severity.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never break the app
  }
}

// Sends any batched lines. Call it inside after() so it runs once the response is on its way.
export async function flushServerLogs(): Promise<void> {
  try {
    await provider?.forceFlush();
  } catch {
    // Delivery problems must never surface to the app
  }
}
