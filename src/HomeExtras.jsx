import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
export function HomeExtras({ data, asset }) {
  const artists = data.artists
    .filter(
      (a) =>
        a.status === "Confirmed" &&
        a.visible !== false &&
        a.category === "Solo artist",
    )
    .slice(0, 4);
  const stories = [
    [
      "Live music.",
      "Discover the voices taking our stage.",
      "lineup",
      data.experience[0]?.photo || "",
      "♪",
    ],
    [
      "Our culture.",
      "Celebrate the traditions of Mithila.",
      "experience",
      data.experience[1]?.photo || "",
      "✦",
    ],
    [
      "Our community.",
      "Rooted in Jaleshwor. Open to everyone.",
      "about",
      data.experience[2]?.photo || "",
      "❋",
    ],
  ];
  const photo = (p, name, symbol) => (
    <div className={"home-photo" + (!p ? " no-photo" : "")}>
      <span aria-hidden="true">{symbol}</span>
      {p && (
        <img
          src={asset(p)}
          alt={name}
          loading="lazy"
          onError={(e) => (e.currentTarget.hidden = true)}
        />
      )}
    </div>
  );
  return (
    <>
      <div className="home-facts">
        {[
          [data.event.date, data.event.time],
          [data.event.venue, "Festival venue"],
          [data.event.entry, "Everyone welcome"],
        ].map(([a, b]) => (
          <div key={a}>
            <strong>{a}</strong>
            <small>{b}</small>
          </div>
        ))}
      </div>
      <section className="section home-discover">
        <div className="eyebrow">DISCOVER MMF</div>
        <h2>One festival. Many experiences.</h2>
        <div className="home-grid">
          {stories.map(([title, desc, route, p, symbol]) => (
            <a className="home-story" href={"#/" + route} key={route}>
              {photo(p, title, symbol)}
              <h3>{title}</h3>
              <p>{desc}</p>
              <strong>
                {route === "lineup"
                  ? "Explore lineup"
                  : route === "experience"
                    ? "Explore experience"
                    : "Our story"}{" "}
                ↗
              </strong>
            </a>
          ))}
        </div>
      </section>
      <section className="section home-artists">
        <div className="home-heading">
          <div>
            <div className="eyebrow">MEET THE ARTISTS</div>
            <h2>Taking the stage.</h2>
          </div>
          <a href="#/lineup">View full lineup ↗</a>
        </div>
        <div className="home-grid">
          {artists.map((a) => (
            <a className="home-story" href="#/lineup" key={a.name}>
              {photo(a.photo, a.name, "♪")}
              <div className="home-artist-caption">
                <h3>{a.name}</h3>
                <small>Live performance</small>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="section home-partners">
        <div className="eyebrow">MADE POSSIBLE TOGETHER</div>
        <h2>Our official partners.</h2>
        {
          <div className="home-partner-group">
            <div className="home-partner-grid">
              {data.partners.map((p) => (
                <div key={p.name}>
                  <small>{p.role}</small>
                  <div className="home-logo-slot">
                    {p.photo ? (
                      <img
                        src={asset(p.photo)}
                        alt={p.name}
                        loading="lazy"
                        onError={(e) => (e.currentTarget.hidden = true)}
                      />
                    ) : (
                      <span>
                        {p.name
                          .split(/\s+/)
                          .slice(0, 3)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                    )}
                  </div>
                  <strong>{p.name}</strong>
                </div>
              ))}
            </div>
          </div>
        }
        <a href="#/partners">Meet our partners ↗</a>
      </section>
      <section className="section home-join">
        <h2>Be part of something meaningful.</h2>
        <p>Join us in celebrating the spirit of Mithila.</p>
        <div>
          <a className="btn" href="#/sponsor">
            Become a Sponsor ↗
          </a>
          <a className="btn outline" href="#/volunteer">
            Join as a volunteer ↗
          </a>
        </div>
      </section>
    </>
  );
}
export function SiteFooter({ data, asset }) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a href="#/home" className="footer-brand">
            <img src={asset("logo.jpg")} alt="MMF" />
            <strong>Mahottari Musical Festival</strong>
          </a>
          <p>Music. Culture. Community.</p>
          <small>{data.event.venue}</small>
          <div className="footer-social" aria-label="Social media">
            {[
              ["Facebook", data.event.facebook, FaFacebookF],
              ["Instagram", data.event.instagram, FaInstagram],
              ["TikTok", data.event.tiktok, FaTiktok],
              ["YouTube", data.event.youtube, FaYoutube],
              [
                "WhatsApp",
                data.event.whatsapp ||
                  (data.event.phone
                    ? "https://wa.me/" + data.event.phone.replace(/\D/g, "")
                    : ""),
                FaWhatsapp,
              ],
            ].map(([name, url, Icon]) =>
              /^https:\/\//.test(url || "") ? (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  title={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={name}
                  className="social-unset"
                  title={name + " link not configured"}
                  aria-label={name + " link not configured"}
                >
                  <Icon aria-hidden="true" />
                </span>
              ),
            )}
          </div>
        </div>
        <div>
          <strong>Explore</strong>
          {[
            ["about", "About us"],
            ["lineup", "Artist lineup"],
            ["experience", "Experience"],
            ["partners", "Our partners"],
          ].map(([r, n]) => (
            <a key={r} href={"#/" + r}>
              {n}
            </a>
          ))}
        </div>
        <div>
          <strong>Get involved</strong>
          <a href="#/sponsor">Sponsorship</a>
          <a href="#/volunteer">Volunteering</a>
          <a href="#/contact">Contact us</a>
          <a href={"mailto:" + data.event.email}>{data.event.email}</a>
          <a href={"tel:" + data.event.phone}>{data.event.phone}</a>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Mahottari Musical Festival · All rights reserved.
      </div>
    </footer>
  );
}
