import { ArrowRight, stackMarks } from './icons'
import { siteMeta, socialLinks } from '@/data/portfolio'
import './Footer.css'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__inner">
        <div className="footer__cta-card">
          <div>
            <span className="footer__eyebrow">08 · Let&apos;s Connect</span>
            <h2 className="footer__title">
              Ready to ship production <em>Agentic AI?</em>
            </h2>
            <p className="footer__copy">
              Based in New Mumbai. Reach out to discuss AI engineering, AWS
              multi-agent architectures, RAG pipelines, or enterprise data builds.
            </p>
          </div>

          <div className="footer__actions">
            <a className="btn btn--flame" href={`mailto:${siteMeta.email}`}>
              {siteMeta.email}
              <span className="btn__dot" aria-hidden="true">
                <ArrowRight />
              </span>
            </a>

            <ul className="footer__socials">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="stack" className="footer__band">
          <span className="footer__watermark" aria-hidden="true">
            {siteMeta.watermark}
          </span>

          <div className="footer__stack">
            <span className="footer__stack-label">Core AI &amp; Cloud Stack</span>
            <ul>
              {stackMarks.map((item) => (
                <li key={item.name}>
                  {item.mark}
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__meta">
          <span>
            © {new Date().getFullYear()} {siteMeta.brand}.
          </span>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
