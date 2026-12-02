import React, { useState, useEffect } from "react";
import { configured, login, logout, session, uploadMedia } from "./cms";
import "./Admin.css";

const menus = [
  ["dashboard", "layout", "Dashboard"],
  ["event", "calendar", "Event details"],
  ["artists", "music", "Artists"],
  ["team", "users", "Team members"],
  ["partners", "handshake", "Partners & sponsors"],
  ["experience", "image", "Experience"],
  ["content", "file", "Page content"],
  ["volunteers", "heart", "Volunteers"],
  ["social", "globe", "Social media"],
  ["contact", "mail", "Contact details"],
];

const icons = {
  layout: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  calendar: "M3 5h18v16H3z M3 10h18 M7 2v6 M17 2v6",
  music:
    "M9 18V5l11-2v13 M9 18a3 2 0 1 1-6 0 3 2 0 1 1 6 0 M20 16a3 2 0 1 1-6 0 3 2 0 1 1 6 0",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M22 21v-2a4 4 0 0 0-3-4 M16 3a4 4 0 0 1 0 8",
  handshake: "M2 8l5-4 5 4 5-4 5 4-4 9-6 4-6-4z M7 4l5 4-3 4 3 2 5-5",
  image: "M3 3h18v18H3z M3 17l6-6 5 5 3-3 4 4 M16 6h.01",
  file: "M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h8",
  heart: "M12 21L3 12C-3 4 8 0 12 7c4-7 15-3 9 5z",
  globe:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2c-6 6-6 14 0 20 M12 2c6 6 6 14 0 20",
  mail: "M3 5h18v14H3z M3 5l9 8 9-8",
  logout: "M10 3H3v18h7 M9 12h13 M17 7l5 5-5 5",
  plus: "M12 5v14 M5 12h14",
  search: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6",
  check: "M4 12l5 5L20 6",
  menu: "M3 5h18 M3 12h18 M3 19h18",
  chevron: "M6 9l6 6 6-6",
};

function Icon({ name, size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name] || icons.file} />
    </svg>
  );
}

const labels = {
  date: "Festival date",
  time: "Festival time",
  entry: "Entry information",
  nepaliDate: "Nepali date",
  countdown: "Countdown date & time (ISO)",
  venue: "Festival venue",
  email: "Email address",
  phone: "Contact number",
  facebook: "Facebook URL",
  instagram: "Instagram URL",
  tiktok: "TikTok URL",
  youtube: "YouTube URL",
  whatsapp: "WhatsApp URL",
  linkedin: "LinkedIn URL",
  portfolio: "Portfolio URL",
  volunteerUrl: "Volunteer registration URL",
  name: "Full name",
  role: "Designation / Role",
  category: "Category",
  status: "Confirmation status",
  bio: "Biography",
  title: "Title",
  description: "Description",
  story: "Our story",
  mission: "Our mission",
  vision: "Our vision",
  url: "Website / Social media URL",
};

const socialKeys = ["facebook", "instagram", "tiktok", "youtube", "whatsapp"];

const eventKeys = ["date", "time", "entry", "nepaliDate", "countdown", "venue"];

const blankRecords = {
  artists: {
    name: "",
    photo: "",
    category: "Solo artist",
    status: "Under discussion",
    bio: "",
    youtube: "",
    visible: false,
  },
  team: {
    name: "",
    role: "",
    photo: "",
    links: {},
  },
  partners: {
    name: "",
    role: "",
    photo: "",
    url: "",
  },
  experience: {
    title: "",
    description: "",
    photo: "",
  },
};

export default function Admin({ data, onSave }) {
  const [auth, setAuth] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [draft, setDraft] = useState(() => structuredClone(data));
  const [baseline, setBaseline] = useState(() => structuredClone(data));
  const [tab, setTab] = useState("dashboard");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState("");
  const [sidebar, setSidebar] = useState(false);
  useEffect(() => {
    setDraft(structuredClone(data));
    setBaseline(structuredClone(data));
  }, [data]);
  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        const valid = await session();

        if (active) {
          setAuth(valid);
        }
      } catch {
        if (active) {
          setAuth(false);
        }
      } finally {
        if (active) {
          setCheckingSession(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const dirty = JSON.stringify(draft) !== JSON.stringify(baseline);

  const notify = (text, failed = false) => {
    setMessage(text);
    setError(failed);
  };

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 5000);

    return () => clearTimeout(timer);
  }, [message]);

  const update = (path, value) => {
    setDraft((old) => {
      const next = structuredClone(old);
      let obj = next;

      for (const key of path.slice(0, -1)) {
        obj[key] ??= {};
        obj = obj[key];
      }

      obj[path.at(-1)] = value;
      return next;
    });
  };

  const navigate = (page) => {
    setTab(page);
    setSearch("");
    setExpanded("");
    setSidebar(false);
  };

  const publish = async () => {
    setBusy(true);
    notify("");

    try {
      const snapshot = structuredClone(draft);
      await onSave(snapshot);
      setBaseline(snapshot);
      notify("Published successfully.");
    } catch (e) {
      notify(e.message, true);
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    if (dirty && !window.confirm("Discard unpublished changes?")) return;
    setDraft(structuredClone(baseline));
    setExpanded("");
    notify("Draft reset.");
  };

  const signOut = async () => {
    if (dirty && !window.confirm("Sign out and discard changes?")) {
      return;
    }

    try {
      await logout();

      setDraft(structuredClone(baseline));
      setAuth(false);
      setPassword("");
      setTab("dashboard");
      notify("");
    } catch (e) {
      notify(e.message, true);
    }
  };

  const field = (path, value, key) => {
    const multiline = [
      "bio",
      "description",
      "story",
      "mission",
      "vision",
    ].includes(key);

    const props = {
      value: value ?? "",
      onChange: (e) => update(path, e.target.value),
    };

    return (
      <label
        key={path.join(".")}
        className={`mmfa-field ${multiline ? "mmfa-wide" : ""}`}
      >
        <span>{labels[key] || key}</span>
        {multiline ? (
          <textarea {...props} rows={4} />
        ) : (
          <input {...props} type={key === "email" ? "email" : "text"} />
        )}
      </label>
    );
  };

  const uploadPhoto = async (path, file) => {
    if (!file) return;

    setReading(true);
    notify("");

    try {
      const photoUrl = await uploadMedia(file, path[0]);

      update(path, photoUrl);

      notify("Photo uploaded successfully. Publish to update website.");
    } catch (error) {
      notify(error.message, true);
    } finally {
      setReading(false);
    }
  };

  const photo = (path, value) => (
    <div className="mmfa-photo-editor mmfa-wide">
      <div className="mmfa-preview">
        {value ? (
          <img
            src={value}
            alt="Photo preview"
            onError={(e) => {
              e.currentTarget.style.visibility = "hidden";
            }}
            onLoad={(e) => {
              e.currentTarget.style.visibility = "visible";
            }}
          />
        ) : (
          <Icon name="image" size={30} />
        )}
      </div>

      <div className="mmfa-photo-fields">
        {field(path, value, "Photo URL or asset filename")}

        <label className="mmfa-upload">
          <Icon name="image" />
          Choose photograph
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={reading}
            onChange={(e) => uploadPhoto(path, e.target.files[0])}
          />
        </label>

        <small>JPG, PNG or WebP · Maximum 5 MB</small>

        {value && (
          <button
            type="button"
            className="mmfa-text-danger"
            onClick={() => update(path, "")}
          >
            Remove photo
          </button>
        )}
      </div>
    </div>
  );

  const renderRecord = (record, path, remove) => {
    const id = path.join(".");
    const name = record.name || record.title || "New record";
    const open = expanded === id;

    return (
      <article className="mmfa-record" key={id}>
        <div className="mmfa-record-head">
          <div className="mmfa-avatar">
            {record.photo ? (
              <img src={record.photo} alt="" />
            ) : (
              name.slice(0, 2).toUpperCase()
            )}
          </div>

          <div className="mmfa-record-info">
            <strong>{name}</strong>
            <small>
              {record.role ||
                record.category ||
                record.description ||
                "Edit details"}
            </small>
          </div>

          {record.status && (
            <span
              className={`mmfa-status ${record.status === "Confirmed" ? "confirmed" : ""}`}
            >
              {record.status}
            </span>
          )}

          {record.visible === false && (
            <span className="mmfa-status">Hidden</span>
          )}

          <button
            type="button"
            className="mmfa-secondary"
            aria-expanded={open}
            onClick={() => setExpanded(open ? "" : id)}
          >
            {open ? "Close" : "Edit"}
            <Icon name="chevron" size={15} />
          </button>
        </div>

        {open && (
          <div className="mmfa-record-body mmfa-form-grid">
            {Object.entries(record).map(([key, value]) => {
              if (key === "photo") {
                return (
                  <React.Fragment key={key}>
                    {photo([...path, key], value)}
                  </React.Fragment>
                );
              }

              if (key === "links") {
                return (
                  <React.Fragment key={key}>
                    <h4 className="mmfa-wide">Social media & portfolio</h4>
                    {Object.keys({
                      facebook: "",
                      instagram: "",
                      linkedin: "",
                      youtube: "",
                      portfolio: "",
                      tiktok: "",
                      ...value,
                    }).map((link) =>
                      field([...path, key, link], value?.[link], link),
                    )}
                  </React.Fragment>
                );
              }

              if (typeof value === "boolean") {
                return (
                  <label className="mmfa-toggle" key={key}>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => update([...path, key], e.target.checked)}
                    />
                    {key === "visible" ? "Visible on public website" : key}
                  </label>
                );
              }

              if (key === "status" || key === "category") {
                const options =
                  key === "status"
                    ? ["Confirmed", "Under discussion", "Cancelled"]
                    : ["Solo artist", "Live band", "Cultural group"];

                return (
                  <label className="mmfa-field" key={key}>
                    <span>{labels[key]}</span>
                    <select
                      value={value}
                      onChange={(e) => update([...path, key], e.target.value)}
                    >
                      {[...new Set([...options, value])]
                        .filter(Boolean)
                        .map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                    </select>
                  </label>
                );
              }

              if (value !== null && typeof value === "object") return null;

              return field([...path, key], value, key);
            })}

            <div className="mmfa-wide mmfa-record-actions">
              <button
                type="button"
                className="mmfa-danger"
                onClick={() => {
                  if (window.confirm(`Remove ${name} from draft?`)) {
                    remove();
                    setExpanded("");
                  }
                }}
              >
                Remove record
              </button>
            </div>
          </div>
        )}
      </article>
    );
  };

  const renderList = (arr, path, type, title) => {
    const items = arr || [];

    const matches = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) =>
        [item.name, item.title, item.role, item.category, item.status]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase()),
      );

    return (
      <section className="mmfa-panel" key={path.join(".")}>
        <div className="mmfa-panel-head">
          <div>
            <h3>{title}</h3>
            <small>{items.length} records</small>
          </div>

          <button
            className="mmfa-primary"
            type="button"
            onClick={() => {
              update(path, [...items, structuredClone(blankRecords[type])]);
              setExpanded([...path, items.length].join("."));
              setSearch("");
            }}
          >
            <Icon name="plus" size={16} />
            Add new
          </button>
        </div>

        <div className="mmfa-records">
          {matches.map(({ item, index }) =>
            renderRecord(item, [...path, index], () =>
              update(
                path,
                items.filter((_, i) => i !== index),
              ),
            ),
          )}

          {!matches.length && (
            <p className="mmfa-empty">No matching records.</p>
          )}
        </div>
      </section>
    );
  };

  const eventPanel = (title, description, keys) => (
    <section className="mmfa-panel">
      <div className="mmfa-panel-head">
        <div>
          <h3>{title}</h3>
          <small>{description}</small>
        </div>
      </div>

      <div className="mmfa-form-grid mmfa-panel-body">
        {keys.map((key) => field(["event", key], draft.event[key], key))}
      </div>
    </section>
  );

  const artists = draft.artists || [];
  const teamCount = (draft.team || []).reduce(
    (total, group) => total + (group.members || []).length,
    0,
  );

  const confirmedCount = artists.filter(
    (a) => a.status === "Confirmed" && a.visible !== false,
  ).length;

  if (checkingSession) {
    return (
      <div className="mmfa mmfa-session-loading">
        <div className="mmfa-spinner" />
        <strong>Restoring your session...</strong>
        <small>MMF Admin Workspace</small>
      </div>
    );
  }
  if (!auth) {
    return (
      <div className="mmfa mmfa-login-page">
        <div className="mmfa-login-brand">
          MAHOTTARI MUSICAL FESTIVAL
          <a href="#/home">Back to website ↗</a>
        </div>

        <div className="mmfa-login-wrap">
          <form
            className="mmfa-login-card"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              notify("");

              try {
                await login(email.trim(), password);
                setAuth(true);
                setPassword("");
              } catch (e) {
                notify(e.message, true);
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="mmfa-login-symbol">
              <Icon name="layout" size={27} />
            </div>

            <span className="mmfa-kicker">ADMIN WORKSPACE</span>
            <h1>Welcome back.</h1>
            <p>Sign in to manage your festival website.</p>

            {!configured && (
              <div className="mmfa-alert error">Backend not configured.</div>
            )}

            <label className="mmfa-field">
              <span>Email address</span>
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </label>

            <label className="mmfa-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </label>

            <button
              className="mmfa-primary mmfa-login-btn"
              disabled={!configured || busy}
            >
              {busy ? "Signing in..." : "Sign in"}
            </button>

            {message && (
              <div
                role="alert"
                className={`mmfa-alert ${error ? "error" : ""}`}
              >
                {message}
              </div>
            )}

            <small className="mmfa-login-note">
              Restricted access · Authorized administrators only
            </small>
          </form>

          <small>© 2026 Mahottari Musical Festival</small>
        </div>
      </div>
    );
  }

  return (
    <div className="mmfa mmfa-shell">
      <aside className={`mmfa-sidebar ${sidebar ? "is-open" : ""}`}>
        <div className="mmfa-brand">
          <div className="mmfa-brand-icon">M</div>
          <div>
            <strong>MMF ADMIN</strong>
            <small>Festival workspace</small>
          </div>
        </div>

        <div className="mmfa-nav-label">MANAGEMENT</div>

        <nav className="mmfa-nav">
          {menus.map(([id, icon, title]) => (
            <button
              key={id}
              className={tab === id ? "active" : ""}
              onClick={() => navigate(id)}
            >
              <Icon name={icon} />
              <span>{title}</span>
            </button>
          ))}
        </nav>

        <div className="mmfa-sidebar-bottom">
          <a href="#/home" target="_blank" rel="noopener noreferrer">
            <Icon name="globe" />
            View website ↗
          </a>

          <button onClick={signOut} disabled={busy || reading}>
            <Icon name="logout" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="mmfa-main">
        <div className="mmfa-topbar">
          <div className="mmfa-top-title">
            <button
              className="mmfa-menu-toggle"
              aria-label="Toggle navigation"
              onClick={() => setSidebar(!sidebar)}
            >
              <Icon name="menu" />
            </button>

            <div>
              <small>MMF 2026 / Management</small>
              <strong>{menus.find((m) => m[0] === tab)?.[2]}</strong>
            </div>
          </div>

          <div className="mmfa-top-actions">
            <span className="mmfa-draft-status">
              <i className={dirty ? "pending" : ""} />
              {dirty ? "Unpublished changes" : "No unsaved changes"}
            </span>

            <button
              className="mmfa-secondary"
              disabled={!dirty || busy || reading}
              onClick={discard}
            >
              Discard
            </button>

            <button
              className="mmfa-primary"
              disabled={busy || reading}
              onClick={publish}
            >
              <Icon name="check" size={16} />
              {busy ? "Publishing..." : "Publish changes"}
            </button>
          </div>
        </div>

        <main className="mmfa-body">
          {message && (
            <div className={`mmfa-alert ${error ? "error" : ""}`} role="status">
              {message}
              <button onClick={() => notify("")}>×</button>
            </div>
          )}

          <fieldset disabled={busy || reading} className="mmfa-fieldset">
            {tab === "dashboard" && (
              <>
                <div className="mmfa-welcome">
                  <div>
                    <span className="mmfa-kicker">FESTIVAL MANAGEMENT</span>
                    <h1>Welcome to MMF Admin.</h1>
                    <p>Manage your festival content from one workspace.</p>
                  </div>

                  <div className="mmfa-event-date">
                    <small>FESTIVAL DATE</small>
                    <strong>{draft.event.date}</strong>
                    <span>{draft.event.time}</span>
                  </div>
                </div>

                <div className="mmfa-stats">
                  {[
                    [
                      "music",
                      confirmedCount,
                      "Confirmed lineup entries",
                      "artists",
                    ],
                    ["users", teamCount, "Team members", "team"],
                    [
                      "handshake",
                      (draft.partners || []).length,
                      "Official partners",
                      "partners",
                    ],
                    [
                      "image",
                      (draft.experience || []).length,
                      "Experiences",
                      "experience",
                    ],
                  ].map(([icon, count, title, page]) => (
                    <button
                      key={page}
                      className="mmfa-stat"
                      onClick={() => navigate(page)}
                    >
                      <div className="mmfa-stat-icon">
                        <Icon name={icon} />
                      </div>
                      <strong>{count}</strong>
                      <span>{title}</span>
                    </button>
                  ))}
                </div>

                <div className="mmfa-dashboard-grid">
                  <section className="mmfa-panel">
                    <div className="mmfa-panel-head">
                      <h3>Quick actions</h3>
                    </div>

                    <div className="mmfa-quick-list">
                      {[
                        ["artists", "music", "Manage artists"],
                        ["team", "users", "Manage committee"],
                        ["partners", "handshake", "Manage sponsors"],
                        ["experience", "image", "Update experience photos"],
                        ["event", "calendar", "Update festival details"],
                        ["social", "globe", "Update social links"],
                      ].map(([page, icon, title]) => (
                        <button key={page} onClick={() => navigate(page)}>
                          <Icon name={icon} />
                          <span>{title}</span>
                          <span>↗</span>
                        </button>
                      ))}
                    </div>
                  </section>

                  <section className="mmfa-panel">
                    <div className="mmfa-panel-head">
                      <h3>Festival overview</h3>
                    </div>

                    <div className="mmfa-overview">
                      {[
                        ["Date", draft.event.date],
                        ["Time", draft.event.time],
                        ["Venue", draft.event.venue],
                        ["Entry", draft.event.entry],
                      ].map(([key, value]) => (
                        <div key={key}>
                          <small>{key}</small>
                          <strong>{value}</strong>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </>
            )}

            {tab !== "dashboard" && (
              <div className="mmfa-page-heading">
                <div>
                  <span className="mmfa-kicker">WEBSITE MANAGEMENT</span>
                  <h1>{menus.find((m) => m[0] === tab)?.[2]}</h1>
                  <p>Edit your content and publish when ready.</p>
                </div>

                {["artists", "team", "partners", "experience"].includes(
                  tab,
                ) && (
                  <div className="mmfa-search">
                    <Icon name="search" size={18} />
                    <input
                      placeholder="Search records..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                )}
              </div>
            )}

            {tab === "event" &&
              eventPanel(
                "Festival information",
                "Manage the public event schedule and location.",
                eventKeys,
              )}

            {tab === "contact" &&
              eventPanel(
                "Official contact information",
                "Contact information displayed across the website.",
                ["email", "phone", "venue"],
              )}

            {tab === "social" &&
              eventPanel(
                "Social media profiles",
                "Update official platform URLs.",
                socialKeys,
              )}

            {tab === "volunteers" &&
              eventPanel(
                "Volunteer registration",
                "Manage the volunteer application form link.",
                ["volunteerUrl"],
              )}

            {tab === "artists" &&
              renderList(
                draft.artists,
                ["artists"],
                "artists",
                "Artist lineup",
              )}

            {tab === "partners" &&
              renderList(
                draft.partners,
                ["partners"],
                "partners",
                "Official partners & sponsors",
              )}

            {tab === "experience" &&
              renderList(
                draft.experience,
                ["experience"],
                "experience",
                "Festival experiences",
              )}

            {tab === "team" &&
              (draft.team || []).map((group, index) =>
                renderList(
                  group.members,
                  ["team", index, "members"],
                  "team",
                  group.title,
                ),
              )}

            {tab === "content" && (
              <section className="mmfa-panel">
                <div className="mmfa-panel-head">
                  <h3>About the festival</h3>
                </div>

                <div className="mmfa-form-grid mmfa-panel-body">
                  {Object.entries(draft.content || {}).map(([key, value]) =>
                    field(["content", key], value, key),
                  )}
                </div>
              </section>
            )}
          </fieldset>

          <div className="mmfa-footer">
            Mahottari Musical Festival · Administration
          </div>
        </main>
      </div>
    </div>
  );
}
