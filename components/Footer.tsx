"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { IndiaFlag } from "./IndiaFlag";

export function Footer() {
  const year = new Date().getFullYear();
  const isHome = usePathname() === "/";
  const resolveHref = (href: string) => (href.startsWith("#") && !isHome ? `/${href}` : href);

  return (
    <footer className="mst-footer">
      <div className="mst-wrap">
        <div className="mst-footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <Image src="/images/logo.jpg" alt="" width={30} height={30} className="mst-brand-seal" />
              <span style={{ fontFamily: "var(--f-display)", fontSize: "1.05rem", color: "#f2efe4" }}>
                Major Sandeep Unnikrishnan Ashok Chakra Foundation
              </span>
            </div>
            <p style={{ fontSize: ".87rem", color: "#8f9788", maxWidth: 340 }}>
              A charitable trust honouring Major Sandeep Unnikrishnan, Ashok Chakra, and carrying
              forward his motto of Seva Parmo Dharma through service to soldiers, families, and
              students.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href={resolveHref("#biography")}>Biography</a></li>
              <li><a href={resolveHref("#trust")}>The Trust</a></li>
              <li><a href={resolveHref("#trustees")}>Trustees</a></li>
              <li><a href={resolveHref("#initiatives")}>Initiatives</a></li>
              <li><a href="/gallery">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>Lakshanam, Valathungal PO, Kollam, Kerala - 691011</li>
              <li>+91 95579 97414</li>
            </ul>
          </div>
        </div>
        <div className="mst-footer-bottom">
          <span>&copy; {year} Major Sandeep Unnikrishnan Ashok Chakra Foundation. All rights reserved.</span>
          <span className="mst-jaihind">
            <IndiaFlag width={26} wave />
            Jai Hind
          </span>
        </div>
        <p className="mst-credit">
          Website designed &amp; developed by{" "}
          <a href="https://www.obsidyne.com" target="_blank" rel="noopener noreferrer">
            Obsidyne
          </a>
        </p>
      </div>
      <div className="mst-ribbon">
        <span className="s1" />
        <span className="s2" />
        <span className="s3" />
      </div>
    </footer>
  );
}
