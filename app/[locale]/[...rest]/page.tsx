import { notFound } from "next/navigation";

// Any unknown /da/... address shows the site's own 404 page.
export default function CatchAll() {
  notFound();
}
