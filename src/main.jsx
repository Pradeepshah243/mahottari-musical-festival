import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  FaYoutube,
  FaFacebookF,
  FaGlobe,
  FaHandshake,
  FaCertificate,
  FaGift,
  FaIdCard,
  FaUtensils,
  FaHandsHelping,
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import "./style.css";
import About from "./About";
import { seed, load, save, login, logout, session, configured } from "./cms";
import Admin from "./Admin";

import { HomeExtras, SiteFooter } from "./HomeExtras";

function Countdown({ date }) {
  const remaining = () =>
    Math.max(0, Math.floor((Date.parse(date) - Date.now()) / 1000));
  const [s, setS] = useState(remaining);
  useEffect(() => {
    const t = setInterval(() => setS(remaining()), 1000);
    return () => clearInterval(t);
  }, [date]);
  return (
    <div id="clock" aria-live="off">
      {s === 0
        ? "Festival day has arrived!"
        : [
            Math.floor(s / 86400),
            Math.floor(s / 3600) % 24,
            Math.floor(s / 60) % 60,
            s % 60,
          ].map((n, i) => (
            <div className="unit" key={i}>
              <strong>{String(n).padStart(2, "0")}</strong>
              <small>{["DAYS", "HRS", "MIN", "SEC"][i]}</small>
            </div>
          ))}
    </div>
  );
}
const pages = [
  ["home", "Home"],
  ["about", "About"],
  ["lineup", "Lineup"],
  ["experience", "Experience"],
  ["partners", "Partners"],
  ["volunteer", "Volunteer"],
  ["contact", "Contact"],
  ["sponsor", "Become a Sponsor"],
];
const asset = (p) =>
  !p
    ? ""
    : /^(https:\/\/|data:image\/)/.test(p)
      ? p
      : import.meta.env.BASE_URL + "assets/" + p;
function Picture({ photo, name }) {
  return (
    <div className="portrait">
      {photo ? (
        <img
          src={asset(photo)}
          alt={name}
          onError={(e) => (e.currentTarget.hidden = true)}
        />
      ) : (
        <span aria-hidden="true">♪</span>
      )}
    </div>
  );
}
/* Dedicated lineup UI. Uses the existing CMS records without changing them. */
function Lineup({ artists = [], event }) {
  const [selected, setSelected] = useState(null);
  const dialog = React.useRef(null);
  const confirmed = artists.filter(
    (a) => a.status === "Confirmed" && a.visible !== false,
  );
  const solo = confirmed.filter((a) => a.category === "Solo artist");
  const groups = confirmed.filter((a) =>
    ["Live band", "Cultural group"].includes(a.category),
  );
  const safeUrl = (value) => {
    try {
      const u = new URL(value);
      return u.protocol === "https:" ? u.href : null;
    } catch {
      return null;
    }
  };
  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open)
      dialog.current.showModal();
  }, [selected]);
  function ArtistPhoto({ artist }) {
    const [failed, setFailed] = useState(false);
    const initials = (artist.name || "Artist")
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
    return (
      <div
        className={
          "lineup-image" +
          (artist.photo === "himesh.png" ? " lineup-poster" : "")
        }
      >
        <div className="lineup-photo-fallback" aria-hidden="true">
          <span>{initials}</span>
          <small>PHOTO COMING SOON</small>
        </div>
        {artist.photo && !failed && (
          <img
            src={asset(artist.photo)}
            alt={artist.name}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    );
  }
  function ArtistCard({ artist, group = false }) {
    const youtube = safeUrl(artist.youtube);
    return (
      <article className={"lineup-card" + (group ? " lineup-group-card" : "")}>
        <button
          type="button"
          className="lineup-photo-button"
          onClick={() => setSelected(artist)}
          aria-label={`View ${artist.name} profile`}
        >
          <ArtistPhoto artist={artist} />
        </button>
        <div className="lineup-card-info">
          <small className="lineup-category">
            {group ? artist.category : "Live artist"}
          </small>
          <h3>{artist.name}</h3>
          {group && (
            <p>
              {artist.bio ||
                (artist.category === "Live band"
                  ? "Live band performance on the festival stage."
                  : "Celebrating Maithili folk dance and cultural traditions.")}
            </p>
          )}
          <div className="lineup-card-actions">
            <button type="button" onClick={() => setSelected(artist)}>
              View profile{" "}
              <span className="lineup-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
            {youtube && (
              <a
                href={youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="lineup-youtube"
                title="Watch on YouTube"
                aria-label={`${artist.name} on YouTube`}
              >
                <FaYoutube aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }
  return (
    <section className="section lineup lineup-v2">
      <div className="lineup-banner">
        <div>
          <div className="eyebrow">THE ARTISTS · MMF 2026</div>
          <h2>
            The voices behind
            <br />
            <em>the rhythm.</em>
          </h2>
          <p>Celebrating extraordinary talent and the spirit of Mithila.</p>
        </div>
        <div className="lineup-banner-meta">
          <span>LIVE IN JALESHWOR</span>
          <strong>{event.date}</strong>
          <span>
            {event.time} · {event.entry}
          </span>
        </div>
      </div>
      {solo.length > 0 && (
        <section className="lineup-block">
          <div className="lineup-block-heading">
            <div>
              <div className="eyebrow">01 / LIVE MUSIC</div>
              <h2>On the main stage.</h2>
            </div>
            <span>{solo.length} artists</span>
          </div>
          <div className="lineup-solo-grid">
            {solo.map((a, i) => (
              <ArtistCard key={`${a.name}-${i}`} artist={a} />
            ))}
          </div>
        </section>
      )}
      {groups.length > 0 && (
        <section className="lineup-block">
          <div className="lineup-block-heading">
            <div>
              <div className="eyebrow">02 / OUR CULTURE, OUR SOUND</div>
              <h2>Bands & cultural performances.</h2>
            </div>
          </div>
          <div className="lineup-group-grid">
            {groups.map((a, i) => (
              <ArtistCard key={`${a.name}-${i}`} artist={a} group />
            ))}
          </div>
        </section>
      )}
      {!confirmed.length && <p>Our lineup will be announced soon.</p>}
      <div className="lineup-visit">
        <div>
          <h3>One stage. Countless memories.</h3>
          <p>
            {event.venue} · {event.entry}
          </p>
        </div>
        <a className="btn" href="#/experience">
          Explore the experience ↗
        </a>
      </div>
      {selected && (
        <dialog
          ref={dialog}
          className="lineup-dialog"
          aria-label={`${selected.name} profile`}
          onClose={() => setSelected(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <div className="lineup-dialog-inner">
            <button
              type="button"
              className="lineup-close"
              onClick={() => dialog.current.close()}
              aria-label="Close artist profile"
              autoFocus
            >
              ×
            </button>
            <ArtistPhoto artist={selected} />
            <div className="eyebrow">{selected.category}</div>
            <h2>{selected.name}</h2>
            <p>
              {selected.bio ||
                "More artist information will be available soon."}
            </p>
            {safeUrl(selected.youtube) && (
              <a
                className="btn"
                href={safeUrl(selected.youtube)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on YouTube ↗
              </a>
            )}
          </div>
        </dialog>
      )}
    </section>
  );
}

function Experience({ data }) {
  const { event, experience } = data;
  const directions =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(event.venue);
  const fallback = ["music.svg", "culture.svg", "community.svg"];
  const categories = ["THE MUSIC", "OUR HERITAGE", "OUR HOMETOWN"];
  const actions = [
    ["Explore lineup", "#/lineup"],
    ["Meet our performers", "#/lineup"],
    ["Our story", "#/about"],
  ];
  return (
    <section className="section lineup-v2 experience-v2">
      <div className="lineup-banner">
        <div>
          <div className="eyebrow">MORE THAN A CONCERT · MMF 2026</div>
          <h2>
            Feel the rhythm of <em>Mithila.</em>
          </h2>
          <p>Music, heritage and community. One unforgettable celebration.</p>
        </div>
        <div className="lineup-banner-meta">
          <span>LIVE IN JALESHWOR</span>
          <strong>{event.date}</strong>
          <span>
            {event.time} · {event.entry}
          </span>
        </div>
      </div>
      <div className="lineup-block">
        <div className="lineup-block-heading">
          <div>
            <div className="eyebrow">01 / DISCOVER THE FESTIVAL</div>
            <h2>Make it a day to remember.</h2>
          </div>
        </div>
        <div className="exp-grid">
          {experience.map((x, i) => (
            <article className="exp-card" key={i}>
              <div className="exp-media">
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <img
                  className={x.photo ? "" : "exp-illustration"}
                  src={asset(x.photo || fallback[i % 3])}
                  alt={x.photo ? x.title : ""}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.hidden = true)}
                />
              </div>
              <div className="exp-copy">
                <div className="eyebrow">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {categories[i] || "THE EXPERIENCE"}
                </div>
                <h3>{x.title}</h3>
                <p>{x.description}</p>
                {actions[i] && <a href={actions[i][1]}>{actions[i][0]} ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="exp-visit">
        <div>
          <div className="eyebrow">02 / VISITOR INFORMATION</div>
          <h2>Plan your visit.</h2>
          <p>Everyone is welcome to celebrate with us.</p>
        </div>
        <div className="exp-facts">
          <div>
            <small>WHEN</small>
            <strong>{event.date}</strong>
            <span>{event.time}</span>
          </div>
          <div>
            <small>WHERE</small>
            <strong>{event.venue}</strong>
          </div>
          <div>
            <small>ADMISSION</small>
            <strong>{event.entry}</strong>
          </div>
        </div>
        <a
          className="btn"
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions ↗
        </a>
      </div>
      <div className="exp-faq">
        <div>
          <div className="eyebrow">03 / GOOD TO KNOW</div>
          <h2>Festival FAQ.</h2>
          <p>Everything you need to know before joining us.</p>
          <a href="#/contact">Still have a question? Contact us ↗</a>
        </div>
        <div className="exp-questions">
          <details>
            <summary>Do I need a ticket?</summary>
            <p>Entry is free, subject to venue capacity.</p>
          </details>
          <details>
            <summary>When and where?</summary>
            <p>
              {event.date}, {event.time}, {event.venue}.
            </p>
          </details>
          <details>
            <summary>How can I support the festival?</summary>
            <p>
              Explore <a href="#/sponsor">sponsorship opportunities</a> or{" "}
              <a href="#/volunteer">join our volunteer team</a>.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

function Partners({ data }) {
  const isMedia = (p) => /media/i.test(p.role || "");
  const isOrganizer = (p) =>
    /^(organized by|co-organized by|managed by|supported by)$/i.test(
      (p.role || "").trim(),
    );
  const groups = [
    [
      "01 / THE ORGANIZING TEAM",
      "Organizers & institutional support.",
      data.partners.filter(isOrganizer),
    ],
    [
      "02 / OUR DIGITAL VOICES",
      "Official media partners.",
      data.partners.filter(isMedia),
    ],
    [
      "03 / OUR SUPPORTERS",
      "Sponsors & festival partners.",
      data.partners.filter((p) => !isOrganizer(p) && !isMedia(p)),
    ],
  ].filter((g) => g[2].length);
  const officialLinks = {
    "Solutions Path Technology Pvt. Ltd.":
      "https://solutionspathtechnology.com.np/",
    "Janakpurdham Gallery": "https://www.facebook.com/Janakpurdhamgallery",
    "Thug Life Janakpur": "https://www.facebook.com/thuglifejnk18",
  };
  function PartnerCard({ partner }) {
    const website = /solutions path technology/i.test(partner.name);
    const Icon = website ? FaGlobe : FaFacebookF;
    const label = website ? "Visit website" : "Facebook page";
    const [failed, setFailed] = useState(false);
    let href = null;
    try {
      const u = new URL(partner.url?.trim() || officialLinks[partner.name]);
      if (
        u.protocol === "https:" &&
        (website ||
          /(^|\.)facebook\.com$/i.test(u.hostname) ||
          u.hostname === "fb.com")
      )
        href = u.href;
    } catch {}
    return (
      <article className="partner-profile">
        <div className="partner-logo">
          <span aria-hidden="true">
            {partner.name
              .split(/\s+/)
              .slice(0, 3)
              .map((w) => w[0])
              .join("")}
          </span>
          {partner.photo && !failed && (
            <img
              src={asset(partner.photo)}
              alt={`${partner.name} logo`}
              loading="lazy"
              onError={() => setFailed(true)}
            />
          )}
        </div>
        <div className="partner-copy">
          <span className="partner-role">{partner.role}</span>
          <h3>{partner.name}</h3>
          {href ? (
            <a
              className="partner-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${partner.name}`}
              title={label}
            >
              <Icon aria-hidden="true" />
            </a>
          ) : (
            <span
              className="partner-link partner-pending"
              title="Official link not configured"
              aria-label={`${label} not configured for ${partner.name}`}
            >
              <Icon aria-hidden="true" />
            </span>
          )}
        </div>
      </article>
    );
  }
  return (
    <section className="section lineup-v2 partners-v2">
      <div className="lineup-banner">
        <div>
          <div className="eyebrow">OUR PARTNERS · MMF 2026</div>
          <h2>
            Built together.
            <br />
            <em>Celebrated together.</em>
          </h2>
          <p>
            Recognizing the organizations that help bring music, culture and
            community together.
          </p>
        </div>
        <div className="lineup-banner-meta">
          <span>MADE POSSIBLE TOGETHER</span>
          <strong>{data.partners.length} partners</strong>
          <span>One shared vision.</span>
        </div>
      </div>
      {groups.map(([label, title, items]) => (
        <div className="lineup-block partner-block" key={title}>
          <div className="lineup-block-heading">
            <div>
              <div className="eyebrow">{label}</div>
              <h2>{title}</h2>
            </div>
          </div>
          <div
            className={`partner-profile-grid ${label.startsWith("01") ? "partner-core" : ""}`}
          >
            {items.map((partner, i) => (
              <PartnerCard
                key={`${partner.name}-${partner.photo}-${i}`}
                partner={partner}
              />
            ))}
          </div>
        </div>
      ))}
      <div className="lineup-visit partner-cta">
        <div className="partner-cta-copy">
          <FaHandshake aria-hidden="true" />
          <div>
            <h3>Make a meaningful impact.</h3>
            <p>
              Join us in supporting Mithila's music, culture and young talent.
            </p>
          </div>
        </div>
        <a className="btn" href="#/sponsor">
          Become a Sponsor ↗
        </a>
      </div>
    </section>
  );
}

function Volunteer({ data }) {
  const { event } = data;
  const registration = (() => {
    try {
      const u = new URL(event.volunteerUrl);
      return u.protocol === "https:" ? u.href : null;
    } catch {
      return null;
    }
  })();
  const benefits = [
    [FaCertificate, "Certificate of appreciation"],
    [FaGift, "Token of appreciation"],
    [FaIdCard, "Official volunteer ID"],
    [FaUtensils, "Food & refreshments"],
    [FaHandsHelping, "Practical event experience"],
  ];
  const roles = [
    [
      "Event coordination",
      "Support schedules, communication and team coordination.",
    ],
    [
      "Stage & backstage",
      "Assist with performer readiness and stage coordination.",
    ],
    ["Artist hospitality", "Welcome artists and assist the hospitality team."],
    [
      "Audience assistance",
      "Guide visitors and report concerns to event staff.",
    ],
    [
      "Entry & help desk",
      "Provide information and assist with visitor enquiries.",
    ],
    ["Media & promotion", "Support approved festival coverage and promotion."],
    [
      "Logistics & operations",
      "Assist with materials and ground arrangements.",
    ],
    ["Cleanliness & environment", "Help maintain a clean, welcoming venue."],
  ];
  const apply = registration ? (
    <a
      className="btn vol-apply"
      href={registration}
      target="_blank"
      rel="noopener noreferrer"
    >
      Apply to volunteer <FaArrowRight aria-hidden="true" />
    </a>
  ) : (
    <span className="vol-unavailable">Registration link unavailable</span>
  );
  return (
    <section className="section lineup-v2 volunteer-v2">
      <div className="lineup-banner">
        <div>
          <div className="eyebrow">JOIN THE TEAM · MMF 2026</div>
          <h2>
            Make the festival
            <br />
            <em>happen.</em>
          </h2>
          <p>
            Be part of the team bringing music, culture and community together.
          </p>
        </div>
        <div className="vol-banner-action">
          <small>UNPAID VOLUNTEERING</small>
          {apply}
          <span>{event.date} · Jaleshwor</span>
        </div>
      </div>
      <section className="vol-block">
        <div className="eyebrow">01 / WHAT YOU GAIN</div>
        <h2>More than an experience.</h2>
        <div className="vol-benefits">
          {benefits.map(([Icon, title]) => (
            <article key={title}>
              <div className="vol-icon">
                <Icon aria-hidden="true" />
              </div>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="vol-block">
        <div className="eyebrow">02 / FIND YOUR ROLE</div>
        <h2>Where you can contribute.</h2>
        <div className="vol-roles">
          {roles.map(([title, description], i) => (
            <article key={title}>
              <span className="vol-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="vol-bottom">
        <section className="vol-process">
          <div className="eyebrow">03 / GET INVOLVED</div>
          <h2>How to join.</h2>
          <ol>
            {[
              "Complete the online registration form.",
              "Select your preferred department and availability.",
              "Wait for the organizing team to contact you regarding selection and briefing.",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>
        <section className="vol-note">
          <div className="eyebrow">BEFORE YOU APPLY</div>
          <h3>Volunteer with purpose.</h3>
          <p>
            This is an unpaid opportunity. Volunteers should be aged 18 or
            above, available on the festival day and willing to follow team
            instructions. Registration does not guarantee selection.
          </p>
          {apply}
          <a className="vol-contact" href="#/contact">
            Have a question? Contact us ↗
          </a>
        </section>
      </div>
    </section>
  );
}

function Contact({ data }) {
  const e = data.event;
  const safe = (value) => {
    try {
      const u = new URL(value);
      return u.protocol === "https:" ? u.href : "";
    } catch {
      return "";
    }
  };
  const phone = String(e.phone || "").replace(/[^+\d]/g, "");
  const whatsapp =
    safe(e.whatsapp) ||
    (phone ? "https://wa.me/" + phone.replace(/\D/g, "") : "");
  const email = e.email
    ? "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(e.email)
    : "";
  const directions =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(e.venue || "Buddhijivi Chowk, Jaleshwor, Nepal");
  const methods = [
    [
      FaPhoneAlt,
      "Call us",
      e.phone,
      phone ? "tel:" + phone : "",
      "Call the team",
    ],
    [FaEnvelope, "Email us", e.email, email, "Compose email"],
    [
      FaWhatsapp,
      "WhatsApp",
      "Connect with our team",
      whatsapp,
      "Start a conversation",
    ],
  ];
  const socials = [
    [FaFacebookF, "Facebook", safe(e.facebook)],
    [FaInstagram, "Instagram", safe(e.instagram)],
    [FaTiktok, "TikTok", safe(e.tiktok)],
    [FaYoutube, "YouTube", safe(e.youtube)],
    [FaWhatsapp, "WhatsApp", whatsapp],
  ];
  return (
    <section className="section lineup-v2 contact-v2">
      <div className="lineup-banner">
        <div>
          <div className="eyebrow">GET IN TOUCH · MMF 2026</div>
          <h2>
            Let’s start a <em>conversation.</em>
          </h2>
          <p>
            For partnerships, media, artists and general festival enquiries.
          </p>
        </div>
        <div className="lineup-banner-meta">
          <span>LIVE IN JALESHWOR</span>
          <strong>{e.date}</strong>
          <span>
            {e.time} · {e.entry}
          </span>
        </div>
      </div>
      <div className="lineup-block">
        <div className="eyebrow">01 / CONNECT WITH US</div>
        <h2>We’re here to help.</h2>
        <div className="ct-methods">
          {methods.map(([Icon, title, value, url, action]) => (
            <article className="ct-card" key={title}>
              <div className="ct-icon">
                <Icon aria-hidden="true" />
              </div>
              <div className="ct-copy">
                <h3>{title}</h3>
                <p>{value}</p>
                {url && (
                  <a
                    href={url}
                    target={url.startsWith("https:") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {action} <FaArrowRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="ct-bottom">
        <article className="ct-venue">
          <div className="eyebrow">02 / FESTIVAL LOCATION</div>
          <div className="ct-location">
            <div className="ct-icon">
              <FaMapMarkerAlt aria-hidden="true" />
            </div>
            <div>
              <h3>Find us in Jaleshwor.</h3>
              <p>{e.venue}</p>
              <p>
                {e.date} · {e.time} · {e.entry}
              </p>
            </div>
          </div>
          <a
            className="btn"
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions ↗
          </a>
        </article>
        <article className="ct-follow">
          <div className="eyebrow">03 / STAY CONNECTED</div>
          <h3>Follow the festival.</h3>
          <p>Artist announcements, festival updates and more.</p>
          <div className="ct-social">
            {socials.map(([Icon, name, url]) =>
              url ? (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                >
                  <Icon aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={name}
                  title={name + " link not configured"}
                  aria-label={name + " link not configured"}
                >
                  <Icon aria-hidden="true" />
                </span>
              ),
            )}
          </div>
        </article>
      </div>
      <div className="ct-quick">
        <div>
          <h3>Want to be part of MMF?</h3>
          <p>Explore partnership and volunteering opportunities.</p>
        </div>
        <div>
          <a className="btn" href="#/sponsor">
            Become a Sponsor ↗
          </a>
          <a className="btn ct-outline" href="#/volunteer">
            Join as a volunteer ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [data, setData] = useState(seed);
  const [contentReady, setContentReady] = useState(false);
  const [route, setRoute] = useState(location.hash.slice(2) || "home");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    load()
      .then((result) => {
        setData(result);
        setContentReady(true);
      })
      .catch((e) => setError(e.message));
    const change = () => {
      setRoute(location.hash.slice(2) || "home");
      setOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title =
      (pages.find((p) => p[0] === route)?.[1] || "Admin") + " | MMF 2026";
  }, [route]);
  if (route === "admin" && !contentReady) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        {error || "Loading festival content..."}
      </div>
    );
  }
  if (route === "admin")
    return (
      <Admin
        data={data}
        onSave={async (d) => {
          await save(d);
          setData(d);
        }}
      />
    );
  return (
    <>
      <header>
        <a className="brand" href="#/home">
          <img src={asset("logo.jpg")} alt="MMF" />
          <span>
            MAHOTTARI<span className="small">MUSICAL FESTIVAL</span>
          </span>
        </a>
        <button
          id="menu"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {pages.map(([id, label]) => (
            <a
              key={id}
              href={"#/" + id}
              aria-current={route === id ? "page" : undefined}
              className={id === "sponsor" ? "btn" : ""}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main className={route === "home" ? "home-page" : "inner-page"}>
        {error && (
          <p role="alert">
            Content service unavailable; showing original content.
          </p>
        )}
        {route === "home" && (
          <>
            {" "}
            <section className="hero">
              <div className="hero-inner">
                <div className="hero-copy">
                  <div className="eyebrow">
                    FIRST EDITION · J A L E S H W O R
                  </div>
                  <div className="festival-name">
                    Mahottari Musical Festival 2026
                  </div>
                  <h1>
                    Our roots.
                    <br />
                    Our rhythm.
                    <br />
                    <em>Our Mithila.</em>
                  </h1>
                  <p>
                    A celebration of music, culture and the next generation. One
                    stage. One community. Everyone welcome.
                  </p>
                  <div className="actions">
                    <a className="btn" href="#/lineup">
                      Explore the lineup ↗
                    </a>
                    <a className="btn outline" href="#/sponsor">
                      Become a Sponsor ↗
                    </a>
                  </div>
                  <div className="event">
                    <span>{data.event.date}</span>
                    <span>{data.event.time}</span>
                    <span>{data.event.entry}</span>
                  </div>
                </div>
                <div className="hero-art">
                  <div className="orbit"></div>
                  <img
                    src={import.meta.env.BASE_URL + "assets/logo.jpg"}
                    alt="Official Mahottari Musical Festival artwork"
                  />
                  <span className="stamp">{data.event.nepaliDate}</span>
                </div>
              </div>
            </section>
            <HomeExtras data={data} asset={asset} />
          </>
        )}
        {route === "about" && (
          <About groups={data.team} content={data.content} />
        )}
        {route === "lineup" && (
          <Lineup artists={data.artists} event={data.event} />
        )}
        {route === "experience" && <Experience data={data} />}
        {route === "partners" && <Partners data={data} />}
        {route === "sponsor" && (
          <section id="sponsor" className="section sponsor">
            <div className="eyebrow">04 / SPONSORSHIP OPPORTUNITIES</div>

            <h2>
              Be part of something
              <br />
              that matters.
            </h2>

            <p>
              Become a sponsor of Mahottari Musical Festival 2026 and help us
              keep the festival free for everyone. Together, we can preserve
              Mithila's cultural heritage, empower young talent and support
              local businesses. Financial and in-kind sponsorships are welcome.
            </p>

            <div className="tiles">
              <article>
                <small>BRAND VISIBILITY</small>
                <h3>Promote your brand</h3>
                <p>
                  Showcase your brand through stage branding, social media
                  promotion, sponsor recognition and on-site activation.
                </p>
              </article>

              <article>
                <small>COMMUNITY IMPACT</small>
                <h3>Support Mithila culture</h3>
                <p>
                  Support artists, cultural performances, youth engagement and
                  essential festival operations.
                </p>
              </article>
            </div>

            <a
              className="btn"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.event.email)}&su=${encodeURIComponent(
                "Sponsorship Inquiry - Mahottari Musical Festival 2026",
              )}&body=${encodeURIComponent(
                `Dear Mahottari Musical Festival Team,

We are interested in sponsoring Mahottari Musical Festival 2026.

Name:
Company / Business Name:
Contact Number:
Preferred Sponsorship Amount:

Please share the available sponsorship packages and benefits.

Thank you.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request Sponsorship ↗
            </a>
          </section>
        )}
        {route === "volunteer" && <Volunteer data={data} />}
        {route === "contact" && <Contact data={data} />}
        {!pages.some((p) => p[0] === route) && (
          <section className="section">
            <h2>Page not found</h2>
            <a href="#/home">Return home</a>
          </section>
        )}
      </main>
      <SiteFooter data={data} asset={asset} />
      <section className="count">
        <div>
          <small>THE COUNTDOWN IS ON</small>
          <h2>See you in Jaleshwor.</h2>
        </div>
        <Countdown date={data.event.countdown} />
      </section>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
