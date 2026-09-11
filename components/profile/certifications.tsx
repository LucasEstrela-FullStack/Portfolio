import { Award, ArrowUpRight } from "lucide-react";
import { certifications, type Certification } from "@/content/certifications";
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
export function Certifications() {
  return (
    <section
      id="certificacoes"
      className="profile-section"
      aria-labelledby="certifications-title"
    >
      <p className="eyebrow">Formação complementar</p>
      <h2 id="certifications-title">Certificações e cursos</h2>
      <p className="section-intro">
        Destaques em desenvolvimento Full Stack, mobile e IA, seguidos de
        arquitetura, liderança e fundamentos.
      </p>
      <ul className="certificate-list">
        {certifications.slice(0, 8).map((certificate) => (
          <CertificationItem key={certificate.name} certificate={certificate} />
        ))}
      </ul>
      <details className="certificate-more">
        <summary>
          Ver mais {certifications.length - 8} cursos e certificados
        </summary>
        <ul className="certificate-list">
          {certifications.slice(8).map((certificate) => (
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
