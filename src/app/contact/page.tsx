export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="rounded-2xl bg-neutral-50 p-6">
        <h1 className="text-center text-3xl font-semibold">Get in Touch</h1>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input placeholder="First Name" className="w-full rounded-md border border-neutral-300 px-3 py-2" />
            <input placeholder="Last Name" className="w-full rounded-md border border-neutral-300 px-3 py-2" />
          </div>
          <input placeholder="Email" type="email" className="w-full rounded-md border border-neutral-300 px-3 py-2" />
          <textarea placeholder="Type your message here..." rows={5} className="w-full rounded-md border border-neutral-300 px-3 py-2" />
          <button className="w-full rounded-md bg-[#FF6C73] px-4 py-2 text-white hover:bg-[#ff5a63]">Send</button>
        </form>
        <div className="rounded-xl border border-neutral-200 p-6">
          <p className="text-sm font-semibold">Quick Contact</p>
          <p className="mt-2 text-sm text-neutral-700">Email: mahmoud_ali@astar.click</p>
          <p className="text-sm text-neutral-700">Phone: 0116691033</p>
          <p className="mt-6 text-sm font-semibold">Follow Us</p>
          <div className="mt-2 flex gap-3 text-neutral-600">
            <span>fb</span>
            <span>ig</span>
            <span>in</span>
          </div>
        </div>
      </div>
    </div>
  );
}


