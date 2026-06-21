import { useEffect } from 'react'

/**
 * Sets the browser tab title for the current page (basic SEO/UX helper).
 * For deeper SEO (meta tags per page, structured data) consider adding
 * react-helmet-async as the project grows.
 */
export default function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title ? `${title} | Sastana Health Care Center` : 'Sastana Health Care Center'
    return () => {
      document.title = previousTitle
    }
  }, [title])
}
