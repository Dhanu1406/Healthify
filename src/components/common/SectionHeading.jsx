export default function SectionHeading({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className={`mb-3 inline-block text-sm font-semibold uppercase tracking-wider ${light ? 'text-primary-300' : 'text-primary-600'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl font-bold sm:text-4xl ${light ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
      {subtitle && <p className={`mt-4 ${light ? 'text-gray-200' : 'text-gray-500'}`}>{subtitle}</p>}
    </div>
  )
}
