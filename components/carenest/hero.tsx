import Image from "next/image"
import { ShieldCheck, Clock, Star } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800 shadow-sm">
            <span className="size-2 rounded-full bg-blue-600" aria-hidden="true" />
            Trusted by 4,000+ families nationwide
          </span>

          <h1 className="text-balance font-serif text-4xl font-extrabold leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
            Compassionate care, right at home.
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-relaxed text-slate-700">
            CareNest pairs your family with vetted, credentialed caregivers who
            deliver clinical-grade support with genuine warmth—so your loved
            ones can heal, thrive, and stay independent where they feel safest.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row mt-2">
            <a 
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-base font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              Find your caregiver
            </a>
            <a 
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-8 text-base font-medium text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:text-blue-700 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              See how it works
            </a>
          </div>

          <dl className="mt-6 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-8">
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <ShieldCheck className="size-4 text-blue-600" aria-hidden="true" />
                Vetted
              </dt>
              <dd className="mt-1 font-serif text-2xl font-bold text-black">
                100%
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <Clock className="size-4 text-blue-600" aria-hidden="true" />
                Support
              </dt>
              <dd className="mt-1 font-serif text-2xl font-bold text-black">
                24/7
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <Star className="size-4 text-blue-600" aria-hidden="true" />
                Rating
              </dt>
              <dd className="mt-1 font-serif text-2xl font-bold text-black">
                4.9/5
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:ml-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <Image
              src="/hero-care.png"
              alt="A home healthcare nurse smiling with an elderly woman in a bright living room"
              width={720}
              height={820}
              priority
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden max-w-[240px] rounded-2xl border border-slate-200 bg-white p-5 shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:block z-10">
            <p className="text-sm font-semibold text-black leading-snug">
              &ldquo;They treat my mother like family.&rdquo;
            </p>
            <p className="mt-2 text-xs font-medium text-slate-600">
              — Elena R., daughter &amp; caregiver
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
