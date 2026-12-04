import LeadForm from "@/components/LeadForm";
export const metadata = { title: "Book a demo · ProductDNA" };
export default function Page() {
  return (<section className="hero-grad"><div className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-2"><div><h1 className="text-4xl font-bold sm:text-5xl">Book a demo</h1><p className="mt-5 text-lg">See your own catalog scored and enriched in a live walkthrough.</p></div><div className="card"><LeadForm kind="demo" cta="Request a demo" withWebsite={true} /></div></div></section>);
}
