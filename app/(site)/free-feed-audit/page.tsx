import Link from "next/link";
import LeadForm from "@/components/LeadForm";
export const metadata = { title: "Free Feed Audit · ProductDNA" };
export default function Page() {
  return (<section className="hero-grad"><div className="mx-auto grid max-w-5xl gap-10 px-5 py-20 md:grid-cols-2"><div><h1 className="text-4xl font-bold sm:text-5xl">Free Feed Audit</h1><p className="mt-5 text-lg">Share your store or feed and we'll send back a product intelligence gap report. Prefer to do it yourself? Create a free account and import up to 50 products.</p>{<Link href="/signup" className="btn-primary mt-6">Create a free account</Link>}</div><div className="card"><LeadForm kind="audit" cta="Request my audit" withWebsite={true} /></div></div></section>);
}
