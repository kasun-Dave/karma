import { SiteHeader, SiteFooter } from "@/components/layout/site-nav";
import { DemoProvider } from "@/components/providers/demo-provider";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <div className="min-h-screen flex flex-col gradient-site">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter compact />
      </div>
    </DemoProvider>
  );
}
