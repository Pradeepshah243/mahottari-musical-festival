import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import "./home-reference.css";
export function HomeExtras({ data, asset }) {
  const e = data.event;
  const artists = (data.artists || []).filter(a => a.status === "Confirmed" && a.visible !== false && a.category === "Solo artist").slice(0,4);
  const [selected, setSelected] = React.useState(null);
  const dialog = React.useRef(null);
  React.useEffect(() => { if(selected && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [selected]);
  const safe = v => { try { const u = new URL(v); return u.protocol === "https:" ? u.href : ""; } catch { return ""; } };
  const image = (photo, name) => <>{photo && <img key={photo} src={asset(photo)} alt={name} loading="lazy" onError={ev => ev.currentTarget.hidden = true}/>}</>;
  return <div className="mmf-reference">
    <section className="ref-hero">
      <div className="ref-copy"><div className="eyebrow">FIRST EDITION · JALESHWOR</div><h1>One festival.<br/>Many experiences.</h1><p>A celebration of music, culture, art and community in the heart of Mahottari. Live performances, cultural showcases and more — all at one festival.</p>
      <div className="ref-features"><a href="#/lineup">♫ Live Music</a><a href="#/experience">✦ Cultural Performances</a><a href="#/about">♡ Community & Youth</a></div>
      <div className="ref-actions"><a className="btn" href="#/lineup">Explore the Lineup →</a><a className="ref-outline" href={safe(e.facebook) || "#/contact"} target={safe(e.facebook) ? "_blank" : undefined} rel="noopener noreferrer">Get Your Festival Updates ♧</a></div></div>
      <figure className="ref-collage"><img src={asset("mmf-hero-collage.webp")} alt="Illustrative festival concept: music, cultural dance and community"/><figcaption>Festival concept imagery</figcaption></figure>
    </section>
    <div className="ref-facts">{[["▣",e.date,e.nepaliDate],["⌖",e.venue,"Festival Venue"],["◇",e.entry,"Everyone welcome"]].map(([icon,title,sub])=><div key={title}><span>{icon}</span><div><strong>{title}</strong><small>{sub}</small></div></div>)}</div>
    <section className="ref-section ref-artists"><div className="ref-stage"><div><div className="eyebrow">MEET THE ARTISTS</div><h2>Taking the stage.</h2><p>A vibrant lineup of artists, bands and cultural performances coming together for an unforgettable live experience in Jaleshwor.</p><div className="ref-actions"><a className="btn" href="#/lineup">View Full Lineup →</a><a className="ref-outline" href="#/experience">Explore Experience ↗</a></div></div><figure><img src={asset("mmf-stage-concept.webp")} alt="Illustrative concert stage concept"/><figcaption>Festival concept imagery</figcaption></figure></div>
    <div className="ref-artist-grid">{artists.map((a,i)=><button type="button" className="ref-artist" key={`${a.name}-${i}`} onClick={()=>setSelected(a)}><span className="ref-initial">{a.name.split(/\s+/).slice(0,2).map(w=>w[0]).join("")}</span>{image(a.photo,a.name)}<span className="ref-artist-caption"><span><strong>{a.name}</strong><small>Live performance</small></span><b>→</b></span></button>)}</div>
    <div className="ref-features ref-strip"><a href="#/lineup">♫ Renowned Artists</a><a href="#/lineup">♬ Live Bands</a><a href="#/experience">✦ Cultural Performances</a><a href="#/lineup">☆ Local Talents</a></div></section>
    <section className="ref-section ref-partners" style={{backgroundImage: `url(${asset("mmf-partner-decoration.webp")})`}}><div className="eyebrow">MADE POSSIBLE TOGETHER</div><h2>Our official partners.</h2><p>A big thank you to our organizers, co-organizers, partners and supporters<br className="ref-break"/> who make this festival possible.</p><div className="ref-ornament">────── ✿ ──────</div><div className="ref-partner-grid">{(data.partners || []).map((p,i)=><a className="ref-partner" href="#/partners" key={`${p.name}-${i}`}><div className="ref-logo"><span>{p.name.split(/\s+/).slice(0,3).map(w=>w[0]).join("")}</span>{image(p.photo,p.name+" logo")}</div><small>{p.role}</small><strong>{p.name}</strong></a>)}</div><a className="ref-partner-link" href="#/partners">Meet our partners ↗</a></section>
    <section className="section home-join"><h2>Be part of something meaningful.</h2><p>Join us in celebrating the spirit of Mithila.</p><div><a className="btn" href="#/sponsor">Become a Sponsor ↗</a><a className="btn outline" href="#/volunteer">Join as a volunteer ↗</a></div></section>
    {selected && <dialog ref={dialog} className="lineup-dialog" aria-label={selected.name} onClose={()=>setSelected(null)} onClick={ev=>{if(ev.target===ev.currentTarget)dialog.current.close();}}><div className="lineup-dialog-inner"><button type="button" className="lineup-close" onClick={()=>dialog.current.close()} aria-label="Close">×</button><div className="ref-dialog-photo">{image(selected.photo,selected.name)}</div><h2>{selected.name}</h2><p>{selected.bio || "More artist information will be available soon."}</p>{safe(selected.youtube)&&<a className="btn" href={safe(selected.youtube)} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>}</div></dialog>}
  </div>;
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
