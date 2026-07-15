import { ArrowRight } from "lucide-react"

export function GlobalAssurance() {
  return (
    <section className="bg-blue-950 py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
          <span className="inline-block rounded-full border border-blue-700 bg-blue-900/50 px-3 py-1 text-sm font-semibold tracking-wide text-blue-300">
            The CareNest Global Assurance
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Real-Time Updates for NRI Family Members
          </h2>
          <p className="text-xl font-medium text-blue-200">
            We bridge the distance for families living abroad.
          </p>
          <p className="text-lg leading-relaxed text-blue-100/90 text-pretty">
            Through our integrated communication system, loved ones living overseas receive prompt, structured medical updates on WhatsApp after every physician visit or clinical milestone. You will always know how your parents or relatives are doing, in real-time, with absolute clinical transparency and peace of mind.
          </p>
          <div className="pt-4">
            <a 
              href="#nri-support"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-base font-semibold text-blue-950 shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-950 gap-2 group"
            >
              Learn More About NRI Support
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
