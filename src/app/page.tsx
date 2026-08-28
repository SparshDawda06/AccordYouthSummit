import { CollageHero } from "@/components/hero/collage-hero";
import { RegisterStub } from "@/components/register-stub";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <main className="relative flex-1 bg-white">
      <SiteNav />
      <CollageHero />
      <RegisterStub />
    </main>
  );
}
