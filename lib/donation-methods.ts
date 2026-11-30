// Ways to give to the Center, shown on step 1 of the donation form
// (components/donate/DonateForm.tsx) on the homepage and the /donate page.
//
// To update a method, edit its entry below. A mobile wallet (DigiWallet or
// E-Kyash) only appears on the site once its `number` is filled in, so a
// blank entry is hidden rather than shown half-finished.
//
// QR codes: put the image in public/donate/ and set `qrImage` to its path
// starting from public, e.g. "/donate/digiwallet-qr.png". Leave it as ""
// if there is no QR code.

export type DonationMethodId = "bank" | "digiwallet" | "ekyash";

export interface DetailRow {
  label: string;
  value: string;
  /** Show a "Copy" button next to this value. */
  copyable?: boolean;
}

export interface DonationMethod {
  id: DonationMethodId;
  /** Tab label on the site. */
  label: string;
  /** Heading above the details. */
  title: string;
  rows: DetailRow[];
  /** Small line shown under the details. */
  note?: string;
  qrImage?: string;
  /** Short "how to give" steps. */
  steps: string[];
}

export const BANK: DonationMethod = {
  id: "bank",
  label: "Bank transfer",
  title: "Bank Transfer Details",
  rows: [
    { label: "Bank Name", value: "Atlantic Bank" },
    { label: "Account Name", value: "A.G. Broaster" },
    { label: "Account Number", value: "2110087132", copyable: true },
    { label: "Account Type", value: "Savings Account" },
  ],
  note: "Account held on behalf of the Islamic Dawah Center of Belize.",
  steps: [
    "Make your transfer to the account above using your own bank.",
    "Continue below so we know to look out for it.",
  ],
};

// ---- Mobile wallets: fill these in to switch them on -----------------------

const DIGIWALLET = {
  accountName: "", // name shown in the DigiWallet app when someone sends to it
  number: "", // DigiWallet phone number, e.g. "+501 6XX XXXX"
  qrImage: "", // e.g. "/donate/digiwallet-qr.png"
};

const EKYASH = {
  accountName: "",
  number: "", // E-Kyash phone number
  qrImage: "", // e.g. "/donate/ekyash-qr.png"
};

// ---------------------------------------------------------------------------

function walletMethod(
  id: "digiwallet" | "ekyash",
  label: string,
  appName: string,
  w: typeof DIGIWALLET,
): DonationMethod | null {
  if (!w.number.trim()) return null;
  const rows: DetailRow[] = [];
  if (w.accountName.trim()) {
    rows.push({ label: "Account Name", value: w.accountName });
  }
  rows.push({ label: `${label} Number`, value: w.number, copyable: true });
  return {
    id,
    label,
    title: `Give with ${label}`,
    rows,
    note: "Account held on behalf of the Islamic Dawah Center of Belize.",
    qrImage: w.qrImage || undefined,
    steps: [
      `Open the ${appName} app on your phone.`,
      w.qrImage
        ? "Scan the QR code, or send money to the number above."
        : "Send money to the number above.",
      "Enter your amount and confirm, then continue below so we know to look out for it.",
    ],
  };
}

export const DONATION_METHODS: DonationMethod[] = [
  walletMethod("digiwallet", "DigiWallet", "DigiWallet", DIGIWALLET),
  walletMethod("ekyash", "E-Kyash", "E-Kyash", EKYASH),
  BANK,
].filter((m): m is DonationMethod => m !== null);

export const METHOD_LABELS: Record<DonationMethodId, string> = {
  bank: "Bank transfer",
  digiwallet: "DigiWallet",
  ekyash: "E-Kyash",
};
