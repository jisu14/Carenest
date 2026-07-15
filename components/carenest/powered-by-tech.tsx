import { ShieldCheck, Activity, Smartphone } from "lucide-react"

export function PoweredByTech() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col items-start space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Seamless Care, Powered by Hadlycare
            </h2>
            <p className="text-lg leading-relaxed text-slate-700">
              Our operations run on Hadlycare&apos;s advanced health-tech platform. This ensures all your electronic health records are securely stored, vitals are remotely monitored in real-time, and every member of your multidisciplinary care team is always on the same page.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <ShieldCheck className="size-8 text-blue-600 mb-4" />
              <h3 className="font-semibold text-black mb-2">Secure EHR</h3>
              <p className="text-sm text-slate-600">Your health records are encrypted, safe, and accessible only to your care team.</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Activity className="size-8 text-blue-600 mb-4" />
              <h3 className="font-semibold text-black mb-2">Remote Vitals</h3>
              <p className="text-sm text-slate-600">Continuous monitoring of SpO2, blood pressure, and ECG streams directly to our clinic.</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:col-span-2">
              <Smartphone className="size-8 text-blue-600 mb-4" />
              <h3 className="font-semibold text-black mb-2">Coordinated Care Team</h3>
              <p className="text-sm text-slate-600">Our family physicians, nurses, and therapists share one unified platform, ensuring no miscommunications in your care journey.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
