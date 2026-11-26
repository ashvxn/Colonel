import type { Metadata } from "next";
import { EventGallery } from "@/components/EventGallery";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icons";
import { Nav } from "@/components/Nav";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { GALLERY_PHOTOS } from "@/lib/galleryPhotos";

const SITE_URL = "https://majorsandeepunnikrishnanfoundation.in";
const PAGE_URL = `${SITE_URL}/gallery`;

const PAGE_TITLE = "Inspirational Indian Award 2026 — Major Sandeep Unnikrishnan Ashok Chakra Memorial Foundation";
const PAGE_DESCRIPTION =
  "The Major Sandeep Unnikrishnan Ashok Chakra Memorial Foundation conducted a conclave at which Air Commodore Prasanth B. Nair, Kirti Chakra (Gaganyaan astronaut), delivered the Memorial Lecture and received the first Inspirational Indian Award 2026. Financial assistance, merit scholarships and laptops were given to deserving students, NCC cadets and Ex-servicemen families before over 600 school and college students.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Inspirational Indian Award 2026",
    "Major Sandeep Unnikrishnan Ashok Chakra Memorial Conclave",
    "Air Commodore Prasanth B Nair",
    "Prasanth B Nair Kirti Chakra",
    "Gaganyaan astronaut Kollam",
    "C Keshavan Memorial Town Hall Kollam",
    "Ashok Chakra Foundation Kollam event",
    "NCC cadet merit awards Kollam",
  ],
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: "/images/gallery/event-01.jpeg", width: 1468, height: 1080, alt: GALLERY_PHOTOS[1].alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/images/gallery/event-01.jpeg"],
  },
};

const STATS = [
  { icon: "shield", title: "Ex-Servicemen Families", body: "Financial assistance extended to select families of Ex-servicemen." },
  { icon: "book", title: "Scholarships for Students", body: "Merit scholarships presented to deserving school and college students." },
  { icon: "users", title: "Merit Awards for NCC Cadets", body: "NCC cadets recognised with merit awards for their service and discipline." },
  { icon: "file", title: "Laptops for College Students", body: "Laptops presented to deserving college students to support their studies." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Event Gallery", item: PAGE_URL },
  ],
};

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Major Sandeep Unnikrishnan Ashok Chakra Memorial Conclave 2026",
  alternateName: ["Space calling GenZ", "Courage calling GenZ"],
  description: PAGE_DESCRIPTION,
  startDate: "2026-11-10T15:00:00+05:30",
  endDate: "2026-11-10T18:00:00+05:30",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "C. Keshavan Memorial Town Hall",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kollam",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
  },
  image: GALLERY_PHOTOS.slice(0, 6).map((p) => `${SITE_URL}${p.src}`),
  organizer: {
    "@type": "NGO",
    name: "Major Sandeep Unnikrishnan Ashok Chakra Foundation",
    url: SITE_URL,
  },
  performer: {
    "@type": "Person",
    name: "Air Commodore Prasanth B. Nair",
    honorificSuffix: "Kirti Chakra",
    description: "Indian Air Force officer and Gaganyaan astronaut-designate",
    award: "Major Sandeep Unnikrishnan Ashok Chakra Memorial Foundation Inspirational Indian Award 2026 (first recipient)",
  },
  about: {
    "@type": "Person",
    name: "Major Sandeep Unnikrishnan",
    honorificSuffix: "Ashok Chakra",
  },
};

const imageGalleryJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  about: eventJsonLd.name,
  image: GALLERY_PHOTOS.map((p) => ({
    "@type": "ImageObject",
    contentUrl: `${SITE_URL}${p.src}`,
    description: p.alt,
  })),
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGalleryJsonLd) }}
      />

      <Nav />

      <header className="mst-hero" style={{ paddingTop: 0 }}>
        <div className="mst-wrap mst-hero-body">
          <div className="mst-hero-grid">
            <div>
              <p className="mst-eyebrow">Major Sandeep Unnikrishnan Ashok Chakra Memorial Foundation</p>
              <h1 style={{ fontSize: "clamp(1.9rem, 6vw, 3.1rem)", marginTop: 14 }}>
                Inspirational Indian <em style={{ color: "var(--c-saffron-ink)", fontStyle: "normal" }}>Award 2026</em>
              </h1>
              <p className="mst-lede" style={{ marginTop: 18, fontSize: "1.05rem", maxWidth: 640 }}>
                Major Sandeep Unnikrishnan Ashok Chakra Memorial Foundation conducted the conclave in which{" "}
                <b>Air Commodore Prasanth B. Nair, Kirti Chakra</b> (Gaganyaan astronaut) delivered the Memorial
                Lecture.
              </p>
              <p className="mst-lede" style={{ marginTop: 16, fontSize: "1.05rem", maxWidth: 640 }}>
                During the event, financial assistance to select Ex-servicemen families, merit scholarships, and
                laptops were also given to deserving students &amp; NCC cadets. Over 600 school and college students
                attended the event.
              </p>
              <blockquote className="mst-quote">
                <p>
                  The first Major Sandeep Unnikrishnan Ashok Chakra Memorial Foundation Inspirational Indian Award
                  2026 was awarded to Air Commodore Prasanth B. Nair, Kirti Chakra.
                </p>
              </blockquote>
            </div>

            <RevealOnScroll>
              <aside className="mst-dossier">
                <div className="mst-mono-tag" style={{ marginBottom: 14 }}>
                  Event Record &middot; Extract
                </div>
                <dl>
                  <div className="mst-dossier-row"><dt>Date</dt><dd>10 Nov 2026</dd></div>
                  <div className="mst-dossier-row"><dt>Time</dt><dd>3:00 PM</dd></div>
                  <div className="mst-dossier-row"><dt>Venue</dt><dd>C. Keshavan Memorial Town Hall, Kollam</dd></div>
                  <div className="mst-dossier-row"><dt>Lecture</dt><dd style={{ color: "var(--c-saffron-ink)" }}>Air Cmde. Prasanth B. Nair</dd></div>
                  <div className="mst-dossier-row"><dt>Honour</dt><dd>Kirti Chakra</dd></div>
                  <div className="mst-dossier-row"><dt>Attendance</dt><dd>600+ students</dd></div>
                </dl>
              </aside>
            </RevealOnScroll>
          </div>

          <div className="mst-grid4" style={{ marginTop: 44 }}>
            {STATS.map((s, i) => (
              <RevealOnScroll key={s.title} className="mst-pillar" delay={i * 0.08}>
                <Icon name={s.icon} style={{ width: 26, height: 26, color: "var(--c-olive)", marginBottom: 18 }} />
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </header>

      <section className="mst-section" id="photographs">
        <div className="mst-wrap">
          <div className="mst-section-head">
            <div>
              <p className="mst-eyebrow">Photographs</p>
              <h2 className="mst-h2" style={{ marginTop: 12 }}>From the Conclave</h2>
            </div>
            <p className="mst-lede">Tap any photograph to view it full size.</p>
          </div>

          <EventGallery />
        </div>
      </section>

      <Footer />
    </>
  );
}
