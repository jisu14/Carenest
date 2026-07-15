import { SiteHeader } from "@/components/carenest/site-header"
import { Hero } from "@/components/carenest/hero"
import { Benefits } from "@/components/carenest/benefits"
import { Services } from "@/components/carenest/services"
import { GlobalAssurance } from "@/components/carenest/global-assurance"
import { PoweredByTech } from "@/components/carenest/powered-by-tech"
import { SiteFooter } from "@/components/carenest/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <SiteHeader />
      <main>
        <Hero />
        <Benefits />
        <Services />
        <GlobalAssurance />
        <PoweredByTech />
      </main>
      <SiteFooter />
    </div>
  )
}
