import {
  Stethoscope,
  Activity,
  HeartHandshake,
  Dumbbell,
  Microscope,
} from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "Physician-Led Clinical Consultations",
    features: [
      { name: "Family Physician Home Consultations", desc: "Comprehensive, in-person clinical evaluations, chronic disease management (e.g., Hypertension, Diabetes, COPD), and personalized care planning." },
      { name: "Telemedicine & Triaging", desc: "Continuous monitoring via our secure platform. We coordinate virtual specialist consultations while your Family Physician retains primary clinical oversight." },
      { name: "Preventive Health Checks", desc: "Routine screenings, adult vaccinations, lifestyle counseling, and geriatric risk assessments." },
    ]
  },
  {
    icon: Activity,
    title: "Transition of Care & Post-Hospitalization",
    features: [
      { name: "Post-ICU Transition Care", desc: "Highly coordinated step-down care for patients recovering from critical illnesses, managing stable tracheostomies, enteral feeding, or urinary catheters." },
      { name: "Post-Operative Recovery", desc: "Comprehensive physical rehabilitation, wound assessment, suture removal, and pain management designed to reduce hospital readmissions." },
      { name: "Palliative & End-of-Life Care", desc: "Empathetic, continuous pain and symptom management, emotional support, and comfort care for terminal illnesses." },
    ]
  },
  {
    icon: HeartHandshake,
    title: "Skilled Nursing & Specialized Wound Care",
    features: [
      { name: "Advanced Bedsore Management", desc: "Expert staging, debridement, and specialized dressing protocols managed by trained wound-care nurses." },
      { name: "Regular Diabetic Foot Care", desc: "Preventive podiatric assessments, sensory testing (monofilament), nail trimming, and diabetic ulcer management." },
      { name: "Bedbound & Chronic Care", desc: "Long-term assistance focusing on respiratory hygiene, DVT prevention, and skin integrity." },
      { name: "Geriatric & Dementia Care", desc: "Tailored cognitive support, behavioral management, and safety planning for seniors." },
    ]
  },
  {
    icon: Dumbbell,
    title: "Multidisciplinary Allied Health Services",
    features: [
      { name: "Home Physiotherapy", desc: "Personalized physical rehabilitation programs for stroke recovery, post-joint replacement, orthopedic conditions, and balance/mobility training." },
      { name: "Nutritional Counseling", desc: "Customized, condition-specific diet planning (diabetic, renal, cardiac, or tube-feeding regimens) curated by a clinical nutritionist." },
      { name: "Medically Trained Care Assistants", desc: "Certified General Duty Assistants for activities of daily living (ADLs), patient positioning, and personal hygiene." },
    ]
  },
  {
    icon: Microscope,
    title: "Diagnostics, Pharmacy & Remote Monitoring",
    features: [
      { name: "Home Lab & Diagnostics", desc: "Blood and urine sample collection at home, with digital reports seamlessly uploaded to your electronic health record." },
      { name: "Doorstep Pharmacy Delivery", desc: "Home delivery of prescription medications, with automated refills and compliance checks coordinated by your physician." },
      { name: "Remote Patient Monitoring (RPM)", desc: "Continuous tracking of vital signs (ECG, SpO2, blood pressure) via Hadlycare's software, alerting our team to early clinical changes." },
    ]
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Our Clinical Services
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Comprehensive Care, Tailored to You
          </h2>
        </div>

        <ul className="mt-14 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const lgSpan = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
            const mdSpan = index === 4 ? 'md:col-span-2' : 'md:col-span-1'
            
            return (
              <li
                key={service.title}
                className={`group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl ${lgSpan} ${mdSpan}`}
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white mb-6">
                  <service.icon className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mb-5 font-serif text-xl font-bold text-black">
                  {service.title}
                </h3>
                <ul className="space-y-4">
                  {service.features.map((feature) => (
                    <li key={feature.name}>
                      <h4 className="font-semibold text-slate-800 text-sm">{feature.name}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {feature.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
