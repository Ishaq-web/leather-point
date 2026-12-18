import Link from "next/link";
import { BRAND } from "@/data/brand";
import { Button } from "@/components/ui/Button";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 md:py-24">
      <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">Account</p>
      <h1 className="mt-3 font-display text-4xl text-chocolate">Welcome</h1>
      <p className="mt-6 leading-relaxed text-muted">
        Secure sign-in and order history will arrive with our backend launch. Your{" "}
        <Link href="/wishlist" className="text-caramel underline-offset-2 hover:underline">
          wishlist
        </Link>{" "}
        and bag are saved locally on this device in the meantime.
      </p>
      <p className="mt-4 text-sm text-muted">
        Need help with an order? Call{" "}
        <a href={`tel:${BRAND.contact.phone.replace(/\s/g, "")}`} className="text-chocolate">
          {BRAND.contact.phone}
        </a>{" "}
        — we are here 24/7.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button href="/shop" magnetic>
          Continue shopping
        </Button>
        <Button href="/wishlist" variant="secondary">
          View wishlist
        </Button>
      </div>
    </div>
  );
}