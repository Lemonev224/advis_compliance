import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

// In development, read the messages file from disk on every request, so edits
// to messages/*.json show up after a refresh. The dev server does not always
// notice changes to JSON files loaded through a dynamic import, which left it
// showing old text (MISSING_MESSAGE errors) until it was restarted.
async function loadMessages(locale: string) {
  if (process.env.NODE_ENV === "development") {
    const { readFile } = await import("node:fs/promises");
    const path = await import("node:path");
    const file = path.join(process.cwd(), "messages", `${locale}.json`);
    return JSON.parse(await readFile(file, "utf8"));
  }
  return (await import(`../../messages/${locale}.json`)).default;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return {
    locale,
    messages: await loadMessages(locale),
  };
});
