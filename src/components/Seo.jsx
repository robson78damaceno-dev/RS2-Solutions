import { useEffect } from 'react'

export default function Seo({
  title = 'RS2 Solutions | Infraestrutura, Redes, Suporte e CFTV',
  description = 'Suporte de informática empresarial, infraestrutura de redes, manutenção de computadores e instalação de câmeras CFTV no Distrito Federal.',
}) {
  useEffect(() => {
    document.title = title

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)[1])
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)[1])
        }
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }

    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
  }, [title, description])

  return null
}
