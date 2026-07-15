import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

export function Benefits() {
  return (
    <section
      id="why-us"
      className="scroll-mt-16 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <Image
              src="/benefits-care.png"
              alt="A caregiver gently holding an elderly person's hands"
              width={640}
              height={640}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 flex flex-col items-start">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold tracking-wide text-blue-700 mb-4">
            The CareNest Difference
          </span>
          <h2 className="text-balance font-serif text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Why Choose a Family Medicine-Led Team?
          </h2>
          <div className="mt-6 space-y-6 text-lg leading-relaxed text-slate-700">
            <p>
              Unlike fragmented single-disease care, our team is uniquely trained to treat the whole person and coordinate your entire healthcare journey.
            </p>
            <p>
              Led by dedicated, postgraduate-trained Family Physicians and powered by Hadlycare&apos;s seamless health-tech platform, we integrate doctors, nurses, therapists, and technology to keep you healthy, safe, and comfortable at home.
            </p>
          </div>
          <ul className="mt-8 space-y-3">
            <li className="flex items-center gap-3 text-slate-700 font-medium">
              <CheckCircle2 className="size-5 text-blue-600" /> Treat the whole person
            </li>
            <li className="flex items-center gap-3 text-slate-700 font-medium">
              <CheckCircle2 className="size-5 text-blue-600" /> Coordinate your healthcare journey
            </li>
            <li className="flex items-center gap-3 text-slate-700 font-medium">
              <CheckCircle2 className="size-5 text-blue-600" /> Postgraduate-trained Family Physicians
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
