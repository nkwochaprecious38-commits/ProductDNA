import LeadForm from "@/components/LeadForm";
export const metadata = { title: "Talk to the ProductDNA team · ProductDNA" };
export default function Page() {
  return (<section className="hero-grad"><div className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-2"><div><h1 className="text-4xl font-bold sm:text-5xl">Talk to the ProductDNA team</h1><p className="mt-5 text-lg">Questions, partnerships or press? Send a note and we'll reply within a business day.</p></div><div className="card"><LeadForm kind="contact" cta="Send message" withWebsite={false} /></div></div></section>);
}
