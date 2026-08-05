import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1 bg-paper pt-40 pb-24">
        <div className="auto-container max-w-3xl">
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-ink-soft">Last updated: {updated}</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-soft [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_h2]:mb-3 [&_a]:text-main [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-main-light [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
