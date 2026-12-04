import Header from "./Header"; import Footer from "./Footer";
export default function Site({ children }: { children: React.ReactNode }) { return (<><Header />{children}<Footer /></>); }
