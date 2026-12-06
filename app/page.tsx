import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";

/** Temporary redirect (307) to default locale — not permanently cached. */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
