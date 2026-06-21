import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { faqs } from '../data/faqs.js'
import PageHeader from '../components/common/PageHeader.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'

export default function FAQ() {
  useDocumentTitle('FAQ')

  return (
    <div>
      <PageHeader
        eyebrow="Got Questions?"
        title="Frequently Asked Questions"
        subtitle="Answers to the questions our patients ask us most often."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FAQAccordion faqs={faqs} />
        </div>
      </section>
    </div>
  )
}
