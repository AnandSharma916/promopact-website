import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPerson } from "@/lib/people";
import { SITE_URL } from "@/lib/pages";
import { DigitalCard, type CardView } from "./DigitalCard";

type Props = { params: Promise<{ person: string }> };

/** Builds the page and metadata for one view of a person's digital card. */
export function cardPage(view: CardView, title: string) {
  async function Page({ params }: Props) {
    const person = getPerson((await params).person);
    if (!person) notFound();
    return <DigitalCard person={person} view={view} />;
  }

  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const person = getPerson((await params).person);
    if (!person) return {};
    const icon = `/${person.slug}/img/${person.favicon}`;
    return {
      metadataBase: new URL(SITE_URL),
      title: `${person.name} | ${title}`,
      description: `${person.name}, ${person.designation} at Promopact Marketing India Pvt Ltd. Contact details and services.`,
      alternates: { canonical: view === "profile" ? `/${person.slug}` : `/${person.slug}/${view}` },
      // The other views repeat the same content for every person, so only the profile is listed.
      ...(view !== "profile" && { robots: { index: false, follow: true } }),
      icons: { icon, shortcut: icon, apple: icon },
    };
  }

  return { Page, generateMetadata };
}
