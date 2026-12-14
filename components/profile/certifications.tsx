import { Award, ArrowUpRight } from "lucide-react";
import { certifications, type Certification } from "@/content/certifications";
import { englishCertifications } from "@/content/portfolio-en";
import type { Locale } from "@/lib/localization";

const featuredCount = 8;
function CertificationItem({ certificate }: { certificate: Certification }) {
  return (
    <li className="certificate">
      <Award size={19} aria-hidden="true" />
      <div>
        <h3>{certificate.name}</h3>
        <p className="certificate-meta">
          {certificate.issuer} · {certificate.issued}
        </p>
        {certificate.description && <p>{certificate.description}</p>}
        <a href={certificate.href} target="_blank" rel="noreferrer">
          {certificate.linkLabel}
          <span className="sr-only">: {certificate.name}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}
export function Certifications({ locale = "pt-BR" }: { locale?: Locale }) {
  const english = locale === "en";
  const items = english ? englishCertifications : certifications;
  const remaining = items.length - featuredCount;
  return (
    <section
      id="certificacoes"
      className="profile-section"
      aria-labelledby="certifications-title"
    >
      <p className="eyebrow">
        {english ? "Continuing education" : "Formação complementar"}
      </p>
      <h2 id="certifications-title">
        {english ? "Certifications and courses" : "Certificações e cursos"}
      </h2>
      <p className="section-intro">
        {english
          ? "Courses in full-stack and mobile development, AI, architecture, and technical leadership."
          : "Destaques em desenvolvimento Full Stack, mobile e IA, seguidos de arquitetura, liderança e fundamentos."}
      </p>
      <ul className="certificate-list">
        {items.slice(0, featuredCount).map((certificate) => (
          <CertificationItem key={certificate.name} certificate={certificate} />
        ))}
      </ul>
      <details className="certificate-more">
        <summary>
          {english
            ? `Show ${remaining} more courses and certificates`
            : `Ver mais ${remaining} cursos e certificados`}
        </summary>
        <ul className="certificate-list">
          {items.slice(featuredCount).map((certificate) => (
            <CertificationItem
              key={certificate.name}
              certificate={certificate}
            />
          ))}
        </ul>
      </details>
    </section>
  );
}
