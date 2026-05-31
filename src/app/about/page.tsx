export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#8b5cf6]">
          About LensCraft
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">
          Precision optics with a minimalist philosophy
        </h1>
      </div>
      <div className="space-y-5 text-[#a1a1aa]">
        <p>
          LensCraft creates adjustable-lens glasses that simplify everyday
          vision. Our variable diopter system gives you quick, fine-grained
          focus control in each eye, reducing the need for multiple readers.
        </p>
        <p>
          We believe adaptive eyewear should feel premium and intuitive. Every
          frame is designed for comfort, balanced optics, and clean styling that
          fits home, office, and travel.
        </p>
        <p>
          Whether your needs change between print, screens, and distance checks,
          LensCraft helps you stay clear and confident in one pair.
        </p>
      </div>
    </div>
  );
}
