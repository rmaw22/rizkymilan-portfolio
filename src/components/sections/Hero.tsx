import { CinematicHero } from '@/components/ui/cinematic-landing-hero'
import type { Personal } from '@/data/personal'

export function Hero({ personal }: { personal: Personal }) {
  return (
    <section id="hero" aria-label="Hero — Introduction">
      <CinematicHero
        brandName={personal.shortName}
        tagline1={personal.shortName}
        tagline2={personal.role}
        cardHeading="Observability, built from scratch."
        cardDescription={
          <span className="text-blue-100/70 text-sm md:text-base lg:text-lg font-normal leading-relaxed">
            At <strong className="text-white font-semibold">Ukirama</strong>, I built ORION: infrastructure tracking via Prometheus and Grafana that kept monolithic and microservice instances highly available.
          </span>
        }
        metricValue={100}
        metricLabel="Observability Coverage"
        highlightTitle="4 Teams Enabled"
        highlightDetail="ORION dashboards"
        ctaHeading="Building Reliable & Scalable Systems."
        ctaDescription="Request my resume by email or review my code on GitHub."
        yearsExperience={personal.stats.yearsExperience}
        appDownloadLink={personal.resumeUrl}
        githubLink={personal.github}
      />
    </section>
  )
}
