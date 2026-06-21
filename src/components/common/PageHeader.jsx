export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section
      className="relative overflow-hidden bg-gray-900 bg-cover bg-center py-20 text-white sm:py-24"
      style={{ backgroundImage: "url('/doctor.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/85 to-gray-900/90" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {eyebrow && (
          <span className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-4 text-base text-primary-50 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  )
}
