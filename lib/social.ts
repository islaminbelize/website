import { Facebook, Instagram, Youtube } from "lucide-react";

export type SocialLink = {
  name: string;
  href: string;
  Icon: typeof Facebook;
};

/**
 * The Center's social accounts, shown in the header and the footer.
 *
 * The original Facebook, Instagram and YouTube accounts (all at the handle
 * "islaminbelize") were deleted, and their icons were sending visitors to
 * error pages. Instagram has since been recreated at the same handle.
 *
 * Add an entry here and nothing else — the header and footer both read this
 * list, and each hides its row while the list is empty. Check a new link
 * resolves while signed out before adding it; a Facebook Page has no clean
 * URL until a username is set on it.
 *
 * Still to add: YouTube, if the Center starts a channel again.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/islaminbelize/",
    Icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/belizeislamicdawahcenter",
    Icon: Facebook,
  },
];

// Re-exported so adding a link above needs no extra import.
export { Facebook, Instagram, Youtube };
