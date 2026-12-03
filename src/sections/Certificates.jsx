import { useState } from "react";
import Reveal from "../components/ui/Reveal.jsx";
import CertificateLightbox from "../components/ui/CertificateLightbox.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { certificates } from "../data/certificates.js";

export default function Certificates() {
  const [activeCertificateId, setActiveCertificateId] = useState(null);
  const availableCertificates = certificates.filter((certificate) => certificate.image);
  const activeIndex = availableCertificates.findIndex(
    (certificate) => certificate.id === activeCertificateId,
  );

  return (
    <section className="section-shell certificates-section" id="certificates">
      <Reveal>
        <SectionHeading
          index="04"
          title="Certificates & achievements"
          description="Selected certificates from my learning journey."
        />
      </Reveal>
      <div className="certificate-grid">
        {certificates.map((certificate, index) => (
          <Reveal className="certificate-reveal" key={certificate.id} delay={(index % 3) * 0.05}>
            <article className="certificate-card">
              {certificate.image ? (
                <button
                  className="certificate-image-button"
                  type="button"
                  onClick={() => setActiveCertificateId(certificate.id)}
                  aria-label={`View ${certificate.title} certificate`}
                >
                  <img
                    src={certificate.image}
                    alt={certificate.alt}
                    loading="lazy"
                  />
                  <span className="certificate-view-label">View certificate ↗</span>
                </button>
              ) : (
                <div
                  className="certificate-image-placeholder"
                  role="img"
                  aria-label={`${certificate.title} certificate image has not been added yet`}
                >
                  <span className="eyebrow">CERTIFICATE IMAGE</span>
                  <span>To be added</span>
                </div>
              )}
              <div className="certificate-meta">
                <div>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                </div>
                {certificate.year && <span>{certificate.year}</span>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <CertificateLightbox
        certificates={availableCertificates}
        activeIndex={activeIndex < 0 ? null : activeIndex}
        onClose={() => setActiveCertificateId(null)}
        onChange={(index) =>
          setActiveCertificateId(availableCertificates[index]?.id ?? null)
        }
      />
    </section>
  );
}
