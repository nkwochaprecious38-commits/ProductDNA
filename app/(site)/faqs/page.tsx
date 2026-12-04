import { FAQS } from "@/lib/content"; import { FaqList } from "@/components/home/Interactive";
export const metadata = { title: "FAQs · ProductDNA" };
export default function Page() { return (<><section className="hero-grad"><div className="mx-auto max-w-4xl px-5 py-20 text-center"><h1 className="text-4xl font-bold sm:text-5xl">Frequently asked questions</h1></div></section><section className="px-5 py-16"><FaqList items={FAQS} /></section></>); }
