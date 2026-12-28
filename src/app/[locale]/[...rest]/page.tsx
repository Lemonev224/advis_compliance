import { notFound } from "next/navigation";

// Any address that doesn't exist shows not-found.tsx, in the visitor's language
export default function UnknownPage() {
  notFound();
}
