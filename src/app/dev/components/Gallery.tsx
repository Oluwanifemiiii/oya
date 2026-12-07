"use client";
import { useState } from "react";
import { AppIcon, EyeletLoader, Logo } from "@/components/brand/Logo";
import { AppHeader } from "@/components/ui/AppHeader";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { SelectField, TextField } from "@/components/ui/Field";
import { ConditionLabel, SellerTypeTag, VerificationBadge } from "@/components/ui/Labels";
import { Sheet } from "@/components/ui/Sheet";
import { ListingCardSkeleton } from "@/components/ui/Skeleton";
import { TabBar } from "@/components/ui/TabBar";
import { useToast } from "@/components/ui/Toast";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-4 rounded-lg bg-surface-1 p-5">
    <h2 className="text-h2">{title}</h2>
    {children}
  </section>
);

export function Gallery() {
  const [sheet, setSheet] = useState(false);
  const toast = useToast();
  return (
    <div className="mx-auto max-w-md pb-28">
      <AppHeader unread={2} />
      <main className="flex flex-col gap-6 px-4">
        <h1 className="text-display">Pre-loved, priced in naira</h1>

        <Section title="Brand">
          <div className="flex items-center gap-4 rounded-lg bg-cream p-4"><Logo height={48} surface="cream" /></div>
          <div className="flex items-center gap-4"><AppIcon size={56} /><EyeletLoader size={40} /></div>
        </Section>

        <Section title="Type">
          <p className="text-h1">Adaeze Closet</p>
          <p className="text-h2">New today in Yaba</p>
          <p className="text-h3">Known faults</p>
          <p className="text-body">Worn twice. Small mark on the left cuff, shown in photo 4.</p>
          <p className="text-small text-text-2">Lekki Phase 1, Lagos</p>
          <p className="text-caption text-text-3">Usually replies within 1 hour</p>
          <p className="text-price">₦8,500 ₦24,000 ₦65,000</p>
        </Section>

        <Section title="Buttons">
          <Button full>Buy now</Button>
          <Button variant="secondary" full>Message seller</Button>
          <Button variant="ghost">See all</Button>
          <Button variant="destructive" full>Report a problem</Button>
          <Button disabled full>Buy now</Button>
        </Section>

        <Section title="Fields and chips">
          <TextField label="Street address" placeholder="e.g. 14 Herbert Macaulay Way" />
          <TextField label="Receiver's phone" defaultValue="0803 412" error="Enter an 11-digit number, e.g. 0803 412 7781" />
          <TextField label="Promo code" placeholder="Not available" disabled />
          <SelectField label="State"><option>Lagos</option><option>Ogun</option><option>FCT Abuja</option></SelectField>
          <div className="flex flex-wrap gap-2">
            <Chip>Size M</Chip><Chip selected>Like new</Chip><Chip icon="sliders" count={3}>Filters</Chip><Chip disabled>Kids (0)</Chip>
          </div>
        </Section>

        <Section title="Listings and trust">
          <div className="flex flex-wrap gap-2">
            <ConditionLabel condition="new_with_tags" /><ConditionLabel condition="new_without_tags" />
            <ConditionLabel condition="like_new" /><ConditionLabel condition="good" /><ConditionLabel condition="fair" />
          </div>
          <div className="flex flex-col gap-2.5">
            <VerificationBadge kind="email" /><VerificationBadge kind="phone" />
            <VerificationBadge kind="id" /><VerificationBadge kind="registered_business" />
          </div>
          <div className="flex gap-2"><SellerTypeTag type="personal" /><SellerTypeTag type="business" /></div>
          <div className="grid grid-cols-2 gap-3"><ListingCardSkeleton /><ListingCardSkeleton /></div>
        </Section>

        <Section title="Overlays">
          <Button variant="secondary" onClick={() => setSheet(true)}>Open sort sheet</Button>
          <Button variant="secondary" onClick={() => toast({ message: "Saved to Favourites", action: { label: "Undo", onClick: () => {} } })}>Toast</Button>
          <Button variant="secondary" onClick={() => toast({ tone: "error", message: "Payment didn't go through. You weren't charged.", action: { label: "Retry", onClick: () => {} } })}>Error toast</Button>
        </Section>

        <EmptyState title="No favourites yet" body="Tap the heart on any item to keep it here. You'll see when the price drops." action={{ label: "Browse New today", href: "/" }} />
      </main>

      <Sheet open={sheet} onClose={() => setSheet(false)} title="Sort by">
        <div className="flex flex-col">
          {["Newest", "Price low to high", "Price high to low", "Nearest"].map((s) => (
            <button key={s} type="button" className="h-12 text-left text-base">{s}</button>
          ))}
        </div>
      </Sheet>
      <TabBar />
    </div>
  );
}
