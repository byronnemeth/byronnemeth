import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata = {
  title: "Live Booking & Press Kit | Byron Nemeth",
  description: "Book Las Vegas guitarist Byron Nemeth for instrumental jazz fusion or guitar-driven hard rock. Watch live footage and download an artist photo.",
  alternates: { canonical: "/booking" },
  openGraph: {
    title: "Live Booking & Press Kit | Byron Nemeth",
    description: "Book Las Vegas guitarist Byron Nemeth for instrumental jazz fusion or guitar-driven hard rock. Watch live footage and download an artist photo.",
    url: "/booking",
    siteName: "Byron Nemeth",
    type: "website",
    images: [{ url: "/Biography5.jpg", width: 1787, height: 675, alt: "Byron Nemeth with a white guitar in front of a colorful mural" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function BookingPage() {
  return (
    <main className="booking-page">
      <style>{`
        .booking-page{background:#080808;color:#fff;min-height:100vh;font-family:var(--font-inter),sans-serif}
        .booking-wrap{width:min(1100px,100%);margin:auto;padding:clamp(110px,14vw,180px) clamp(20px,5vw,52px) 88px;box-sizing:border-box}
        .booking-kicker{color:#f59e0b;font-size:12px;font-weight:650;letter-spacing:.25em;text-transform:uppercase;margin:0 0 18px}
        .booking-page h1{font-size:clamp(52px,10vw,112px);line-height:.98;letter-spacing:-.05em;margin:0 0 24px;font-weight:750}
        .booking-page h2{font-size:clamp(28px,4vw,42px);line-height:1.15;margin:0 0 16px}
        .booking-page p:not(.booking-kicker),.booking-page li{font-size:17px;line-height:1.65;color:#d0cdca}
        .booking-hero,.booking-media{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(22px,5vw,64px);align-items:center}
        .booking-photo{width:100%;height:auto;max-height:490px;object-fit:cover;object-position:center 35%;display:block;border:1px solid #604717}
        .booking-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
        .booking-button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 18px;border:1px solid #c78626;color:#ffd18d;text-decoration:none;font-size:15px;font-weight:650;text-align:center;box-sizing:border-box}
        .booking-button:hover{background:#252019}.booking-button:focus-visible{outline:2px solid #fff;outline-offset:4px}
        .booking-primary{background:#f59e0b;color:#101010}.booking-primary:hover{background:#ffc05c}
        .booking-section{margin-top:clamp(50px,8vw,88px);padding-top:32px;border-top:1px solid #392a16}
        .booking-formats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .booking-format{border:1px solid #392a16;background:#12100d;padding:22px}.booking-format h3{margin:0 0 8px;font-size:21px}.booking-format p{margin:0}
        .booking-video{width:min(100%,270px);aspect-ratio:9/16;display:block;border:1px solid #604717;margin-inline:auto}
        .booking-page .booking-text-link{color:#fbbf67;text-underline-offset:4px}
        @media(max-width:680px){.booking-hero,.booking-media,.booking-formats{grid-template-columns:1fr}.booking-photo{max-height:420px}}
      `}</style>
      <Nav activePage="Booking" />
      <div className="booking-wrap">
        <header className="booking-hero">
          <div>
            <p className="booking-kicker">Live booking &amp; press kit · Las Vegas</p>
            <h1>Byron Nemeth</h1>
            <p>Las Vegas guitarist and bandleader Byron Nemeth brings Jeff Beck-inspired instrumental jazz fusion, melodic hard rock, and expressive improvisation to the stage.</p>
            <div className="booking-actions">
              <a className="booking-button booking-primary" href="mailto:byron@byronnemeth.com?subject=Live%20booking%20inquiry">Inquire about a show</a>
              <a className="booking-button" href="#live-reel">Watch live footage</a>
              <a className="booking-button" href="/Biography5.jpg" download="Byron-Nemeth-Artist-Photo.jpg">Download artist photo</a>
            </div>
          </div>
          <img className="booking-photo" src="/Biography5.jpg" alt="Portrait of guitarist Byron Nemeth" />
        </header>
        <section className="booking-section" aria-labelledby="performance-formats">
          <h2 id="performance-formats">Performance formats</h2>
          <div className="booking-formats">
            <article className="booking-format"><h3>Modes &amp; Moods</h3><p>An instrumental set of jazz fusion and rock, with melodic guitar and live improvisation.</p></article>
            <article className="booking-format"><h3>Byron Nemeth Group</h3><p>A full-band set of guitar-driven hard rock originals.</p></article>
          </div>
        </section>
        <section className="booking-section booking-media" id="live-reel" aria-labelledby="booking-live">
          <div>
            <p className="booking-kicker">On stage</p>
            <h2 id="booking-live">Live footage</h2>
            <ul>
              <li>Performed with the Byron Nemeth Group at the 2026 NAMM Show in Anaheim.</li>
              <li>Played lead guitar with Images of Eden on a 21-show U.S. tour supporting Metal Church and Doro.</li>
            </ul>
            <p><a className="booking-text-link" href="https://www.youtube.com/shorts/jE6rGBf0x-U" target="_blank" rel="noopener noreferrer">Watch on YouTube</a> · <a className="booking-text-link" href="/bio">Read the full bio</a></p>
          </div>
          <iframe className="booking-video" src="https://www.youtube.com/embed/jE6rGBf0x-U" title="Byron Nemeth live performance reel" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen />
        </section>
        <section className="booking-section" aria-labelledby="booking-contact">
          <h2 id="booking-contact">Booking inquiries</h2>
          <p>Include your event date, city, venue, and the performance format you have in mind.</p>
          <a className="booking-button booking-primary" href="mailto:byron@byronnemeth.com?subject=Live%20booking%20inquiry">Email Byron for booking</a>
        </section>
      </div>
      <Footer />
    </main>
  );
}
