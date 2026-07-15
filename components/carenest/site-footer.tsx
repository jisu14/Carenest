import { HeartPulse } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <HeartPulse className="size-6" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-bold tracking-tight text-black">
                CareNest
              </span>
            </a>
            <p className="mt-4 max-w-sm text-pretty text-base font-medium leading-relaxed text-slate-700">
              Bringing the family clinic to your living room.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-600">
              <p><strong className="font-semibold text-slate-800">Phone:</strong> 1-800-CARENST</p>
              <p><strong className="font-semibold text-slate-800">Email:</strong> hello@carenest.com</p>
              <p><strong className="font-semibold text-slate-800">Headquarters:</strong> New York, NY</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-black">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {['Home', 'Services', 'NRI Care', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-black">
              Legal
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {['Privacy Policy', 'Terms of Service', 'HIPAA Compliance'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8 text-center sm:text-left">
          <p className="text-sm font-medium text-slate-500">
            © 2026 CareNest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
