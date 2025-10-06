export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Privacy Policy</h1>
      <p className="mt-3 text-neutral-700">
        We respect your privacy. Astra collects only the data necessary to provide and improve our
        services. We never sell personal data. Contact us if you have any questions.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-6 text-sm text-neutral-700">
        <li>Data is encrypted at rest and in transit.</li>
        <li>You can request data export or deletion at any time.</li>
        <li>Cookies are used for authentication and analytics.</li>
      </ul>
    </div>
  );
}


