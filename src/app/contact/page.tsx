export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#8b5cf6]">
          Contact
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">
          We are here to help
        </h1>
        <p className="text-[#a1a1aa]">
          Questions about lens adjustment, fit, or orders? Reach out and our team
          will get back to you within one business day.
        </p>
      </div>
      <form className="space-y-4 rounded-2xl border border-white/10 bg-[#13101c] p-6">
        <div className="space-y-1">
          <label htmlFor="name" className="text-sm font-medium text-[#f5f5f5]">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="w-full rounded-lg border border-white/10 bg-[#1a1626] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#a1a1aa] focus:outline-none focus:ring-1 focus:ring-[#7c3aed]"
            placeholder="Your name"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium text-[#f5f5f5]">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="w-full rounded-lg border border-white/10 bg-[#1a1626] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#a1a1aa] focus:outline-none focus:ring-1 focus:ring-[#7c3aed]"
            placeholder="you@example.com"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="message" className="text-sm font-medium text-[#f5f5f5]">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            className="w-full rounded-lg border border-white/10 bg-[#1a1626] px-3 py-2 text-sm text-[#f5f5f5] placeholder-[#a1a1aa] focus:outline-none focus:ring-1 focus:ring-[#7c3aed]"
            placeholder="How can we help?"
          />
        </div>
        <p className="text-xs text-[#a1a1aa]">
          This demo form is static. Connect your preferred form provider for
          production submissions.
        </p>
      </form>
    </div>
  );
}
