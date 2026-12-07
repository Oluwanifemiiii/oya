import { notFound } from "next/navigation";
import { Gallery } from "./Gallery";

export const metadata = { title: "Components", robots: { index: false } };

/** Dev-only page to compare components against design-handoff/.../Main.dc.html. 404 in production. */
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Gallery />;
}
