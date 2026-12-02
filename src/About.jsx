import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
  FaGlobe,
  FaMusic,
  FaUsers,
  FaLandmark,
  FaHandsHelping,
  FaBullseye,
  FaEye,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const createMember = (name, role, photo, links = {}) => ({
  name,
  role,
  photo,
  links,
});

export const committee = [
  {
    title: "Organizing Committee",
    members: [
      createMember("Suman Kumar Chaudhary", "Coordinator", "suman.jpg"),
      createMember("Ganesh Sah", "Co-Coordinator", "ganesh.jpg"),
      createMember("Manish Kumar Thakur", "Secretary", "manish.jpg"),
      createMember("Pradeep Raut", "Treasurer", "pradeep.jpg", {
        facebook: "",
        instagram: "",
        linkedin: "",
        portfolio: "https://rautpradeep.com.np",
      }),
      createMember("Shivam Jha", "Spokesperson", "shivam.jpg"),
    ],
  },
  {
    title: "Senior Advisers",
    members: [
      createMember("Ishwon Das", "Senior Adviser", "ishwon.jpg"),
      createMember("Reya Ghazi", "Senior Adviser", "reya.jpg"),
    ],
  },
  {
    title: "Social Media Management",
    members: [
      createMember(
        "Aaditya Sah",
        "Social Media Management Coordinator",
        "aaditya.jpg",
      ),
    ],
  },
  {
    title: "Organizing Committee Members",
    members: [
      createMember("Aakash Paswan", "Committee Member", "aakash.jpg"),
      createMember("Sachin Jha", "Committee Member", "sachin.jpg"),
      createMember("Bharat Thakur", "Committee Member", "bharat.jpg"),
      createMember("Vikas Yadav", "Committee Member", "vikas.jpg"),
      createMember("Arjun Sah", "Committee Member", "arjun.jpg"),
      createMember("Bibek Chaudhary", "Joint Secretary", "bibek.jpg"),
    ],
  },
];

const socialPlatforms = [
  { key: "facebook", label: "Facebook", Icon: FaFacebookF },
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedinIn },
  { key: "tiktok", label: "TikTok", Icon: FaTiktok },
  { key: "youtube", label: "YouTube", Icon: FaYoutube },
  { key: "portfolio", label: "Portfolio", Icon: FaGlobe },
];

const objectives = [
  {
    Icon: FaLandmark,
    title: "Preserve our heritage",
    description:
      "Celebrate Maithili language, folk music, traditional dance and the cultural identity of Mithila.",
  },
  {
    Icon: FaMusic,
    title: "Promote local talent",
    description:
      "Provide a meaningful platform for regional musicians, performers and emerging artists.",
  },
  {
    Icon: FaUsers,
    title: "Empower the youth",
    description:
      "Encourage young people to reconnect with their roots through creativity, music and active participation.",
  },
  {
    Icon: FaHandsHelping,
    title: "Strengthen our community",
    description:
      "Bring families, businesses, artists and local organizations together through a shared cultural experience.",
  },
];

function validLink(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function MemberCard({ member }) {
  const initials = member.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  const links = socialPlatforms
    .map((platform) => ({
      ...platform,
      href: validLink(member.links?.[platform.key]),
    }))
    .filter((platform) => platform.href);

  const primaryLink = validLink(member.links?.portfolio) || links[0]?.href;

  const photo = (
    <div className="mmf-member-photo">
      <span aria-hidden="true">{initials}</span>

      {member.photo && (
        <img
          key={member.photo}
          src={
            member.photo.startsWith("https://") ||
            member.photo.startsWith("data:")
              ? member.photo
              : import.meta.env.BASE_URL + "assets/team/" + member.photo
          }
          alt={member.name}
          loading="eager"
          onLoad={(event) => {
            event.currentTarget.style.display = "";
          }}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      )}
    </div>
  );

  return (
    <article className="mmf-member">
      {primaryLink ? (
        <a
          href={primaryLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${member.name}'s profile`}
        >
          {photo}
        </a>
      ) : (
        photo
      )}

      <h4>
        {primaryLink ? (
          <a href={primaryLink} target="_blank" rel="noopener noreferrer">
            {member.name}
          </a>
        ) : (
          member.name
        )}
      </h4>

      <p className="mmf-member-role">{member.role}</p>

      {links.length > 0 && (
        <div className="mmf-member-socials">
          {links.map(({ key, label, Icon, href }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on ${label}`}
              title={label}
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function TeamGroup({ group, variant = "primary" }) {
  if (!group?.members?.length) return null;
  return (
    <section className={`mmf-team-group mmf-team-${variant}`}>
      <div className="mmf-group-heading">
        <h3 className="mmf-group-title">{group.title}</h3>
      </div>
      <div className="mmf-team-grid">
        {group.members.map((member, index) => (
          <MemberCard key={`${member.name}-${index}`} member={member} />
        ))}
      </div>
    </section>
  );
}
export default function About({ groups = committee, content = {} }) {
  return (
    <section id="about" className="section mmf-about">
      {/* Festival introduction */}

      <div className="mmf-about-intro">
        <div>
          <div className="eyebrow">01 / OUR STORY</div>

          <h2>
            More than
            <br />
            <em>a music festival.</em>
          </h2>
        </div>

        <div className="mmf-about-copy">
          <h3>A celebration of who we are.</h3>

          <p>
            {content.story ||
              "Mahottari Musical Festival is a community-driven cultural initiative bringing together contemporary music, traditional Maithili performances and regional talent on one stage."}
          </p>

          <p>
            With its first edition in Jaleshwor, the festival aims to reconnect
            the younger generation with Mithila's rich cultural heritage while
            creating a welcoming space for families, artists and communities to
            celebrate together.
          </p>

          <div className="mmf-about-actions">
            <a
              className="btn"
              href="#/about"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("committee")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Meet our team
            </a>

            <a className="mmf-about-link" href="#/experience">
              Explore the festival →
            </a>
          </div>
        </div>
      </div>

      {/* Why we organize this festival */}

      <div className="mmf-purpose">
        <div>
          <div className="eyebrow">WHY WE STARTED</div>

          <h2>Culture belongs to everyone.</h2>

          <p>
            As lifestyles change, many young people are becoming less connected
            to their traditional music, language and cultural practices.
            Mahottari Musical Festival was conceived to celebrate these
            traditions in a way that resonates with today's generation.
          </p>

          <p>
            By keeping entry free, we aim to make this experience accessible to
            everyone and build a stronger sense of community, pride and
            belonging.
          </p>
        </div>

        <div className="mmf-purpose-stats">
          <div>
            <strong>01</strong>
            <span>First Edition in Jaleshwor</span>
          </div>

          <div>
            <strong>FREE</strong>
            <span>Entry for Everyone</span>
          </div>

          <div>
            <strong>05</strong>
            <span>Planned Cultural Dance Groups</span>
          </div>

          <div>
            <strong>ONE</strong>
            <span>Community, Shared Heritage</span>
          </div>
        </div>
      </div>

      {/* Mission and vision */}

      <div className="mmf-mission-grid">
        <article className="mmf-info-card">
          <div className="mmf-info-icon">
            <FaBullseye />
          </div>

          <h3>Our Mission</h3>

          <p>
            {content.mission ||
              "To preserve and promote Mithila's cultural heritage, support local and regional artists, empower young people and create an inclusive platform for artistic expression through music and cultural performances."}
          </p>
        </article>

        <article className="mmf-info-card">
          <div className="mmf-info-icon">
            <FaEye />
          </div>

          <h3>Our Vision</h3>

          <p>
            {content.vision ||
              "To establish Jaleshwor as a vibrant destination for cultural celebrations and develop Mahottari Musical Festival into a sustainable platform that connects generations, strengthens local communities and celebrates Mithila's identity."}
          </p>
        </article>
      </div>

      {/* Festival objectives */}

      <div className="mmf-objectives">
        <div className="mmf-center-heading">
          <div className="eyebrow">WHAT WE STAND FOR</div>

          <h2>Our objectives.</h2>

          <p>Creating a positive impact beyond the stage.</p>
        </div>

        <div className="mmf-objective-grid">
          {objectives.map(({ Icon, title, description }) => (
            <article className="mmf-info-card" key={title}>
              <div className="mmf-info-icon">
                <Icon />
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Community impact */}

      <div className="mmf-community">
        <div className="eyebrow">BEYOND THE MUSIC</div>

        <h2>Building something meaningful.</h2>

        <p>
          Through this festival, we aim to encourage cultural tourism, support
          local businesses, create opportunities for volunteers and artists, and
          strengthen Jaleshwor's identity as a welcoming cultural destination.
        </p>

        <a className="btn" href="#/sponsor">
          Support our vision →
        </a>
      </div>

      {/* Organizing committee */}

      <div id="committee" className="mmf-committee">
        <div className="mmf-center-heading">
          <div className="eyebrow">THE PEOPLE BEHIND MMF 2026</div>

          <h2>Meet our team.</h2>

          <p>The people bringing music, culture and community together.</p>
        </div>

        <TeamGroup group={groups[0]} />
        <div className="mmf-leadership-grid">
          <TeamGroup group={groups[1]} variant="advisers" />
          <TeamGroup group={groups[2]} variant="social" />
        </div>
        <TeamGroup group={groups[3]} variant="members" />
      </div>

      {/* Official organizers */}

      <div className="mmf-organizations">
        <div>
          <small>ORGANIZED BY</small>
          <h3>Citizens Welfare Center (CWC)</h3>
        </div>

        <div>
          <small>CO-ORGANIZED BY</small>
          <h3>Solutions Path Technology Pvt. Ltd.</h3>
        </div>

        <div>
          <small>MANAGED BY</small>
          <h3>Team Alpha</h3>
        </div>

        <div>
          <small>SUPPORTED BY</small>
          <h3>Jaleshwor Municipality</h3>
        </div>
      </div>
    </section>
  );
}
