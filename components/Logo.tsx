import Link from "next/link";
export default function Logo({ className = "h-9" }: { className?: string }) {
  return (<Link href="/" aria-label="ProductDNA home"><img src="/logo.png" alt="ProductDNA" className={`${className} w-auto`} /></Link>);
}
