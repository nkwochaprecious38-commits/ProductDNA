export const NAV = [
  { label: "Platform", items: [["How it works", "/how-it-works"], ["Google Ads", "/google-ads"], ["Meta Ads", "/meta-ads"], ["AI Discovery & Agentic Commerce", "/ai-discovery"], ["Onsite Commerce", "/onsite"]] },
  { label: "Use Cases", items: [["Enterprise", "/enterprise"], ["Agencies", "/agencies"]] },
  { label: "Customers", items: [["Case studies", "/case-studies"], ["Testimonials", "/#testimonials"]] },
  { label: "Resources", items: [["Pricing", "/pricing"], ["Blog", "/blog"], ["Research", "/research"], ["FAQs", "/faqs"]] },
  { label: "Company", items: [["About", "/about"], ["Contact", "/contact"], ["Press", "/press"], ["Careers", "/careers"]] },
] as const;

export const FOOTER = [
  { title: "Platform", links: NAV[0].items },
  { title: "Customers", links: [["Case studies", "/case-studies"], ["Use Cases", "/enterprise"], ["Enterprise", "/enterprise"], ["Agencies", "/agencies"]] },
  { title: "Resources", links: [["Pricing", "/pricing"], ["Blog", "/blog"], ["Research", "/research"], ["FAQs", "/faqs"], ["Product feed optimization", "/topics/product-feed-optimization"], ["Product data", "/topics/product-data"], ["AI discovery", "/topics/ai-discovery"], ["Proof", "/topics/proof"]] },
  { title: "Company", links: NAV[4].items },
] as const;

export const FAQS = [
  ["What is ProductDNA?", "ProductDNA is the product intelligence engine for AI commerce. It scores your catalog, enriches weak listings with accurate attributes, use cases and shopper questions, and tracks controlled tests so you can see which changes actually lift performance."],
  ["What is product intelligence?", "It is the structured, machine-readable detail about each product that search engines, ad platforms and AI shopping agents read when they decide what to show, cite or recommend. ProductDNA generates it and keeps it current."],
  ["How is ProductDNA different from a feed manager?", "A feed manager distributes the data you already have. ProductDNA improves what that data says: it finds gaps, fills them with grounded attributes, and records experiments so you know which edits paid off before they ship everywhere."],
  ["How is it different from AI visibility or AEO tools?", "Visibility tools report where you appear. ProductDNA works on the inputs that decide whether AI systems can surface your products at all, then connects those improvements to revenue rather than a vanity score."],
  ["Does ProductDNA replace my catalog or commerce stack?", "No. You import a CSV export (or paste product rows) and export enriched data back. There is no replatforming, and your feed manager and storefront stay exactly as they are."],
  ["Which surfaces does it support?", "Google Ads (Shopping, Performance Max, Demand Gen), Meta Ads (Advantage+ catalog), AI discovery and agentic commerce, and onsite search and recommendations."],
  ["How are results measured?", "Every result is compared against a control. The experiment tracker records control and variant outcomes, computes lift and a two-proportion confidence check, and keeps the evidence next to the product changes."],
  ["Will my products show up in ChatGPT, Gemini and AI Overviews?", "ProductDNA improves readiness and input quality so answer engines and shopping agents can understand your products. It cannot guarantee placement, ranking or citation on any AI surface."],
  ["What kind of results can I expect?", "Results depend on your catalog and starting point. Gains come from richer data measured against a control, not from promises. Use the free audit to see where your biggest gaps are."],
  ["How do I get started?", "Create a free account, import up to 50 products, and read your product intelligence score and gap report. Upgrade when you want to enrich more of the catalog."],
] as const;

export type PageDef = { slug: string; eyebrow: string; title: string; lead: string; blocks: { h: string; p: string }[]; stats?: { v: string; l: string }[]; cta?: string };
const P = (slug: string, eyebrow: string, title: string, lead: string, blocks: [string, string][], stats?: [string, string][]): PageDef => ({ slug, eyebrow, title, lead, blocks: blocks.map(([h, p]) => ({ h, p })), stats: stats?.map(([v, l]) => ({ v, l })) });

export const PAGES: PageDef[] = [
  P("how-it-works", "Platform", "From messy catalog to AI-ready product data", "Four steps take a raw export to enriched, validated data you can publish anywhere shoppers and agents look.", [
    ["1. Import your catalog", "Upload a CSV from your PIM, store or merchant feed. ProductDNA maps SKU, title, brand, category, description and any attributes you already have."],
    ["2. Score every product", "A deterministic scoring model rates attribute coverage, title quality, description depth, use cases, search terms and shopper Q&A, so you see exactly where each product falls short."],
    ["3. Enrich with grounded AI", "Goal-based enrichment writes missing attributes, richer titles, use cases and answers. It only uses facts present in your data, and every output is validated against a schema."],
    ["4. Test and publish", "Log controlled experiments, compare control to variant, and export the winning data as CSV for your feed manager, ad platforms and storefront."]]),
  P("google-ads", "Platform", "Stronger product data for Google Shopping and Performance Max", "Google matches products to searches using your feed. Richer titles and attributes give its systems more to match.", [
    ["Titles that mirror real searches", "ProductDNA weaves in the terms shoppers use, in the order that matters, without keyword stuffing."],
    ["Attribute completeness", "Color, material, fit, size and occasion are filled where your data supports them, which widens the queries each product can serve."],
    ["Feed-ready export", "Download enriched data as CSV and load it into Merchant Center through the feed tools you already use."]], [["+28%", "revenue lift in a matched-spend test (illustrative benchmark)"]]),
  P("meta-ads", "Platform", "Better catalog signals for Meta Advantage+", "Advantage+ catalog ads learn from product detail. Clearer products produce better creative matching and audience signals.", [
    ["Descriptions built for scanning", "Short, factual copy and consistent attributes make catalog ads clearer in feed placements."],
    ["Consistent taxonomy", "Normalized categories and attributes keep product sets clean across prospecting and retargeting."],
    ["Test before you scale", "Record holdout results in the experiment tracker so budget follows evidence."]], [["+21.4%", "ROAS lift in a holdout test (illustrative benchmark)"]]),
  P("ai-discovery", "Platform", "Be understood by AI shopping agents", "Answer engines recommend products they can read clearly. ProductDNA turns thin listings into structured, quotable product facts.", [
    ["Conversational attributes", "Natural-language facts and shopper Q&A pairs that agents can quote accurately."],
    ["Schema-ready output", "Structured fields you can map into product schema markup on your pages."],
    ["Honest scope", "We improve readiness. No tool can guarantee placement or citation in ChatGPT, Gemini or AI Overviews."]]),
  P("onsite", "Platform", "Richer attributes for onsite search and recommendations", "Site search is only as good as the data behind it. Fill the attributes your filters and ranking depend on.", [
    ["Filterable attributes", "Complete color, material, fit and style fields make facets useful instead of empty."],
    ["Synonyms and search terms", "Realistic shopper phrasing for each product helps retrieval for natural-language queries."],
    ["Measured on your site", "Run A/B tests on search results and log the outcomes next to the data changes."]], [["+28.3%", "onsite revenue lift in a significance-tested A/B (illustrative benchmark)"]]),
  P("enterprise", "Use cases", "Product intelligence for large catalogs", "Governance, throughput and proof for teams managing tens of thousands of SKUs.", [
    ["Scale", "Batch enrichment with credit tracking and per-product score history."],
    ["Control", "Every enrichment is stored beside the original so merchandisers can review before publishing."],
    ["Proof", "Controlled experiments give finance-ready evidence for each investment."]]),
  P("agencies", "Use cases", "One workspace to improve every client's feeds", "Audit prospects quickly, show gaps in minutes, and deliver measurable feed improvements.", [
    ["Pitch with real gaps", "Run a client's export through the audit and walk in with specific numbers."],
    ["Repeatable delivery", "The same score, enrich, test and export loop for every account."],
    ["Report the lift", "Experiment records keep results organized per client and surface."]]),
  P("case-studies", "Customers", "Results from controlled tests", "Illustrative benchmark scenarios showing the kinds of measurements ProductDNA is built to capture. These are examples for planning, not customer claims.", [
    ["Apparel on Google Shopping", "Matched-spend test of enriched vs existing feed: +28% revenue lift."],
    ["Footwear on Meta Advantage+", "Holdout test at near-identical spend: +21.4% ROAS lift."],
    ["Beauty in AI recommendations", "Review of AI-assistant recommendations for makeup queries after enrichment."],
    ["Luxury onsite search", "Significance-tested A/B on search results: +28.3% revenue lift."]]),
  P("about", "Company", "We make products understandable to machines", "Shoppers now ask AI to find products for them. If the product data is thin, good products stay invisible. ProductDNA exists to fix that.", [
    ["Our belief", "Great product data should not require armies of copywriters. Grounded AI plus clear measurement can do the heavy lifting."],
    ["Our standard", "We only use facts supported by your data, validate every output, and show you the evidence."],
    ["Our team", "Engineers and commerce operators building the data layer of AI-mediated shopping."]]),
  P("press", "Company", "Press", "Media inquiries and brand resources.", [["Contact the team", "Email press requests through the contact form and we'll reply promptly."], ["Brand assets", "Our logo is available on request."]]),
  P("careers", "Company", "Build the data layer for AI commerce", "We hire thoughtful engineers, designers and commerce specialists.", [["Open roles", "No openings are listed right now. Introduce yourself through the contact form and we'll keep you in mind."], ["How we work", "Small team, clear ownership, honest measurement."]]),
  P("research", "Resources", "Research", "Notes on product data quality, AI discovery and experiment design.", [["Why attribute coverage matters", "Sparse attributes narrow the queries a product can match. Coverage is the cheapest lever to pull first."], ["Designing a fair feed test", "Match spend, hold out a control, and wait for significance before declaring a winner."], ["What AI shopping agents read", "Structured fields, consistent taxonomy and quotable facts beat long marketing copy."]]),
  P("security", "Company", "Security", "How we protect your data.", [["Access control", "Row Level Security isolates every account's data in the database."], ["Secrets", "Server credentials never reach the browser."], ["Your data", "Catalog data is used only to serve your own workspace."]]),
  P("privacy", "Legal", "Privacy Policy", "How ProductDNA handles personal and catalog data.", [["What we collect", "Account details you provide, catalog data you import, and basic usage records such as credit consumption."], ["How we use it", "To operate the service, enforce plan limits, and respond to support requests."], ["Your choices", "Contact us to export or delete your data."]]),
  P("terms", "Legal", "Terms of Service", "The agreement for using ProductDNA.", [["Use of the service", "Use ProductDNA lawfully and only with data you have the right to process."], ["Plans and billing", "Paid plans are billed through our payment provider and activate after verified payment confirmation."], ["No guarantees", "Performance results depend on your catalog and channels and are not guaranteed."]]),
  P("topics/product-feed-optimization", "Topic", "Product feed optimization", "Improve the data your feeds carry, not just how they are delivered.", [["Fix the source", "Weak titles and missing attributes limit every channel at once."], ["Measure each change", "Pair edits with controlled tests."]]),
  P("topics/product-data", "Topic", "Product data quality", "What makes product data good enough for machines to use.", [["Completeness", "Fill the attributes shoppers filter by."], ["Consistency", "Use one taxonomy and unit style."], ["Accuracy", "Never invent facts to fill a field."]]),
  P("topics/ai-discovery", "Topic", "AI discovery", "How AI assistants find and recommend products.", [["Legibility first", "Agents quote what they can read clearly."], ["Structured facts", "Attributes and Q&A outperform vague copy."]]),
  P("topics/proof", "Topic", "Proof and measurement", "How to prove that better data lifts results.", [["Control groups", "Compare against products or periods left unchanged."], ["Significance", "Don't call a winner on noise."]]),
];
