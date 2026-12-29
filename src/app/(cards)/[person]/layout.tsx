import { PEOPLE } from "@/lib/people";

export const dynamicParams = false;

export const generateStaticParams = () => PEOPLE.map(({ slug }) => ({ person: slug }));

export default function PersonLayout({ children }: { children: React.ReactNode }) {
  return children;
}
