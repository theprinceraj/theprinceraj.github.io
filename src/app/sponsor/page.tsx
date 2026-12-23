import { Sponsor } from "@/components/daylight/Sponsor";
import { pageMetadata } from "@/content/structured-data";

export default function Page() {
    return <Sponsor />;
}

export const metadata = pageMetadata(
    "Sponsor",
    "Support Prince Raj's open-source projects and writing through GitHub Sponsors or Razorpay (UPI, cards, net banking).",
    "/sponsor",
);
