import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware Link: <Link href="/blog"> renders /da/blog.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
