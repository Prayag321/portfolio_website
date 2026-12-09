'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from './icons'
import {
  awards,
  certification,
  education,
  experiences,
  projects,
  skillGroups,
} from '@/data/portfolio'
import './Projects.css'

export default function Projects() {
  return (
    <>
      {/* Selected Work & Platforms */}
      <section id="work" className="section work">
        <div className="section__inner">
          <header className="section__head">
            <div>
              <span className="section__eyebrow">04 · Production Systems</span>
              <h2 className="section__title">
                Selected <em>Work</em>
              </h2>
            </div>
            <p className="section__desc">
              Production Agentic AI, RAG pipelines, and enterprise data engineering
              delivered across Life Sciences, pharma, and regulated domains.
            </p>
          </header>

          <div className="work__grid">
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="project-card__top">
                  <span className="project-card__index">{project.index}</span>
                  <span className="project-card__meta">
                    {project.year} · {project.role}
                  </span>
                  <span className="project-card__metric">{project.metric}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <div className="project-card__bottom">
                  <ul className="project-card__tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <a className="project-card__link" href={project.href}>
                    <span>Details</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="section experience">
        <div className="section__inner">
          <header className="section__head">
            <div>
              <span className="section__eyebrow">05 · Experience</span>
              <h2 className="section__title">
                Career <em>Timeline</em>
              </h2>
            </div>
            <p className="section__desc">
              Owning cloud-native Agentic AI architectures, multi-agent
              orchestration, and data pipelines end-to-end.
            </p>
          </header>

          <div className="exp__list">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.company}
                className="exp-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="exp-card__header">
                  <div>
                    <h3 className="exp-card__company">{exp.company}</h3>
                    <p className="exp-card__role">
                      {exp.role}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </p>
                  </div>
                  <span className="exp-card__period">{exp.period}</span>
                </div>

                <div className="exp-card__streams">
                  {exp.highlights.map((stream) => (
                    <div key={stream.heading} className="exp-stream">
                      <h4 className="exp-stream__title">{stream.heading}</h4>
                      {stream.stack && (
                        <p className="exp-stream__stack">{stream.stack}</p>
                      )}
                      <ul className="exp-stream__bullets">
                        {stream.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section id="skills" className="section skills">
        <div className="section__inner">
          <header className="section__head">
            <div>
              <span className="section__eyebrow">06 · Technical Skills</span>
              <h2 className="section__title">
                Core <em>Capabilities</em>
              </h2>
            </div>
            <p className="section__desc">
              Languages, agentic frameworks, AWS/Azure cloud infrastructure, vector
              &amp; lakehouse data layers, and observability tooling.
            </p>
          </header>

          <div className="skills__grid">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                className="skill-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="skill-card__num">0{idx + 1}</span>
                <h3 className="skill-card__title">{group.category}</h3>
                <ul className="skill-card__pills">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications, Awards & Education */}
      <section id="credentials" className="section credentials">
        <div className="section__inner">
          <header className="section__head">
            <div>
              <span className="section__eyebrow">07 · Recognition &amp; Credentials</span>
              <h2 className="section__title">
                Awards &amp; <em>Education</em>
              </h2>
            </div>
          </header>

          <div className="cred__layout">
            <div className="cred__col">
              <div className="cred-feature">
                <span className="cred-badge">Certification</span>
                <h3 className="cred-feature__title">{certification.title}</h3>
                <p className="cred-feature__sub">{certification.subtitle}</p>
              </div>

              <div className="cred-feature">
                <span className="cred-badge">Education · {education.period}</span>
                <h3 className="cred-feature__title">{education.degree}</h3>
                <p className="cred-feature__sub">{education.institution}</p>
              </div>
            </div>

            <div className="awards__grid">
              {awards.map((award) => (
                <div key={award.title} className="award-card">
                  <span className="award-card__star" aria-hidden="true">
                    *
                  </span>
                  <h3 className="award-card__title">{award.title}</h3>
                  <p className="award-card__detail">{award.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
