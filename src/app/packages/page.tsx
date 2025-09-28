import Link from "next/link";

const tiers = [
  { name: "Starter", price: "1000 EGP", items: ["10 practice exams", "Objective questions", "Priority support"] },
  { name: "Standard", price: "2500 EGP", items: ["50 practice exams", "Short answers", "Progress tracking"] },
  { name: "Premium", price: "4000 EGP", items: ["Unlimited exams", "1000 students", "Auto‑marking"] },
  { name: "Customized", price: "5000 EGP", items: ["All question types", "Advanced analytics", "Dedicated support"] },
];

export default function PackagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-center text-3xl font-semibold">Simple Pricing, Powerful Features</h1>
      <p className="mx-auto mt-2 max-w-2xl text-center text-neutral-600">
        Choose the plan that fits your needs. No hidden fees, cancel anytime.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {tiers.map((t) => (
          <div key={t.name} className="rounded-2xl border border-neutral-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold">{t.name} Plan</h3>
            <p className="mt-2 text-3xl font-bold text-[#4C135C]">{t.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-700">
              {t.items.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#FF6C73]" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/auth/register?plan=${t.name.toLowerCase()}`}
              className="mt-6 inline-block w-full rounded-md bg-neutral-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-neutral-800"
            >
              Choose Package
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}


