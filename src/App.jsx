import React, { useState } from 'react';
import {
  CalendarPlus,
  Clock,
  Heart,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import Countdown from './components/Countdown';
import CouplePhotoSpot from './components/CouplePhotoSpot';
import FloatingPetals from './components/FloatingPetals';
import {
  FloralDivider,
  GaneshaIcon,
  GaneshaMedallion,
  PalaceArchTop,
  RoyalCorners,
  RoyalElephantPair,
  RoyalPeacockPair,
} from './components/Ornaments';
import PalaceDoors from './components/PalaceDoors';
import Reveal from './components/Reveal';
import {
  EVENTS,
  FAMILY_GROUPS,
  KIDS_INVITE,
  WEDDING_INFO,
} from './data/weddingData';

function buildGoogleCalendarUrl(item, location) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${item.title} — Dr. Keshav & Dr. Manu Wedding`,
    dates: `${item.calendarStart}/${item.calendarEnd}`,
    details: item.description,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function App() {
  const [doorsOpen, setDoorsOpen] = useState(false);

  return (
    <div className="page-shell">
      <PalaceDoors isOpen={doorsOpen} onOpen={() => setDoorsOpen(true)} />
      <FloatingPetals />
      {/* Top Navigation */}
      <header className="top-nav">
        <div className="nav-inner">
          <a href="#top" className="monogram">
            K <span className="amp">&amp;</span> M
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#couple">Couple</a>
            <a href="#events">Events</a>
            <a href="#venue">Venue</a>
            <a href="#family">Family</a>
            <a href="#contact" className="nav-rsvp-pill">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-card hero-enter">
            <PalaceArchTop />
            <RoyalCorners />
            <GaneshaMedallion />
            <RoyalElephantPair />
            <p className="invocation-text">{WEDDING_INFO.invocation}</p>
            <p className="shubh-vivah-tag">Shubh Vivah</p>

            <h1 className="couple-headline">
              <span>{WEDDING_INFO.groom.name}</span>
              <span className="weds-word">weds</span>
              <span>{WEDDING_INFO.bride.name}</span>
            </h1>

            <p className="hero-date">{WEDDING_INFO.mainDateDisplay}</p>
            <p className="hero-venue-sub">{WEDDING_INFO.venue.name}</p>

            <FloralDivider />

            <Countdown targetDate={WEDDING_INFO.mainDateISO} />

            <div className="hero-actions">
              <a href="#events" className="btn-primary-maroon">
                View Wedding Schedule
              </a>
              <a href="#venue" className="btn-outline-gold">
                Venue &amp; Directions
              </a>
            </div>
          </div>
        </section>

        {/* Couple & Photo Placeholder Section */}
        <section id="couple" className="section-block">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <RoyalPeacockPair />
                <span className="eyebrow">Sacred Union</span>
                <h2>With Warmest Blessings</h2>
                <FloralDivider />
              </div>
            </Reveal>

            <div className="couple-layout">
              <Reveal delay={100}>
                <CouplePhotoSpot />
              </Reveal>

              <Reveal delay={200}>
                <div className="couple-details-card">
                <div className="person-block">
                  <span className="person-role">The Groom • {WEDDING_INFO.groom.title}</span>
                  <h3>{WEDDING_INFO.groom.name}</h3>
                  <p className="parents-line">
                    Beloved son of <strong>{WEDDING_INFO.groom.parents}</strong>
                  </p>
                  <p className="lineage-line">{WEDDING_INFO.groom.grandparents}</p>
                </div>

                <div className="union-symbol" aria-hidden="true">
                  <Heart size={18} fill="#C59B5F" color="#C59B5F" />
                </div>

                <div className="person-block">
                  <span className="person-role">The Bride • {WEDDING_INFO.bride.title}</span>
                  <h3>{WEDDING_INFO.bride.name}</h3>
                  <p className="parents-line">
                    Beloved daughter of <strong>{WEDDING_INFO.bride.parents}</strong>
                  </p>
                  <p className="lineage-line">{WEDDING_INFO.bride.grandparents}</p>
                </div>

                <blockquote className="invite-quote">
                  “{WEDDING_INFO.invitationNote}”
                </blockquote>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Wedding Events Timeline */}
        <section id="events" className="section-block section-tinted">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <span className="eyebrow">Celebrations</span>
                <h2>Wedding Itinerary</h2>
                <p className="section-sub">
                  Join us on 06 &amp; 07 December 2026 at The Grand Sapphire, Meerut.
                </p>
                <FloralDivider />
              </div>
            </Reveal>

            <div className="events-grid">
              {EVENTS.map((dayGroup, idx) => (
                <Reveal key={dayGroup.id} delay={idx * 120}>
                  <article
                    className={`day-card ${dayGroup.highlight ? 'day-card-highlight' : ''}`}
                  >
                  <div className="day-card-header">
                    <div>
                      <h3 className="day-title">{dayGroup.day}</h3>
                      <p className="day-location">
                        <MapPin size={15} /> {dayGroup.locationName}
                      </p>
                    </div>
                    {dayGroup.highlight && (
                      <span className="wedding-day-badge">
                        <Sparkles size={13} /> Wedding Day
                      </span>
                    )}
                  </div>

                  <div className="ceremony-list">
                    {dayGroup.items.map((item) => (
                      <div key={item.title} className="ceremony-row">
                        <div className="ceremony-info">
                          <div className="ceremony-top">
                            <h4>{item.title}</h4>
                            <span className="ceremony-time">
                              <Clock size={13} /> {item.time}
                            </span>
                          </div>
                          <p className="ceremony-desc">{item.description}</p>
                        </div>
                        <a
                          href={buildGoogleCalendarUrl(item, dayGroup.locationName)}
                          target="_blank"
                          rel="noreferrer"
                          className="calendar-btn"
                          title={`Add ${item.title} to Google Calendar`}
                        >
                          <CalendarPlus size={15} />
                          <span>Save</span>
                        </a>
                      </div>
                    ))}
                  </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Venues & Baraat Note */}
        <section id="venue" className="section-block">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <span className="eyebrow">Directions &amp; Travel</span>
                <h2>Venues &amp; Baraat Details</h2>
                <FloralDivider />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="baraat-banner">
                <strong>Baraat Departure Note:</strong> {WEDDING_INFO.baraatNote}
              </div>
            </Reveal>

            <div className="venues-grid">
              <Reveal delay={140}>
                <div className="venue-card">
                <span className="venue-tag">Main Wedding Venue (06 &amp; 07 Dec)</span>
                <h3>{WEDDING_INFO.venue.name}</h3>
                <p>{WEDDING_INFO.venue.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${WEDDING_INFO.venue.mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-maroon"
                >
                  <MapPin size={16} /> Open in Google Maps
                </a>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div className="venue-card">
                <span className="venue-tag">Baraat Departure Point (07 Dec, 10:00 AM)</span>
                <h3>Groom’s Residence (Faridabad)</h3>
                <p>{WEDDING_INFO.hosts.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${WEDDING_INFO.hosts.mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                >
                  <MapPin size={16} /> Open in Google Maps
                </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Family & Kids' Corner */}
        <section id="family" className="section-block section-tinted">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <span className="eyebrow">With Love From</span>
                <h2>Family &amp; Well-Wishers</h2>
                <p className="section-sub">
                  Hosted by <strong>{WEDDING_INFO.hosts.names}</strong>
                </p>
                <FloralDivider />
              </div>
            </Reveal>

            <div className="family-grid">
              {FAMILY_GROUPS.map((group, idx) => (
                <Reveal key={group.title} delay={idx * 70}>
                  <div className="family-card">
                    <h3>
                      <Users size={16} /> {group.title}
                    </h3>
                    <ul>
                      {group.members.map((member) => (
                        <li key={member}>{member}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={180}>
              <div className="kids-banner">
              <span className="kids-eyebrow">{KIDS_INVITE.heading}</span>
              <p className="kids-quote">{KIDS_INVITE.quote}</p>
              <div className="kids-chips">
                {KIDS_INVITE.names.map((kid) => (
                  <span key={kid} className="kid-chip">
                    {kid}
                  </span>
                ))}
              </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-block">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <span className="eyebrow">Get In Touch</span>
                <h2>Family Contact</h2>
                <p className="section-sub">
                  For travel coordination, accommodation, or Baraat timings, please reach out to us.
                </p>
                <FloralDivider />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="contact-single-wrap">
              <div className="contact-card">
                <div className="phone-list">
                  {WEDDING_INFO.hosts.phones.map((phone) => (
                    <a key={phone} href={`tel:+91${phone}`} className="phone-item">
                      <Phone size={16} />
                      <span>+91 {phone}</span>
                    </a>
                  ))}
                </div>

                <div className="address-box">
                  <strong>Residence Address</strong>
                  <p>{WEDDING_INFO.hosts.address}</p>
                </div>
              </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-ganesha">
          <GaneshaIcon className="footer-ganesha-svg" />
        </div>
        <p className="footer-couple">Dr. Keshav &amp; Dr. Manu • 07 December 2026</p>
        <p className="footer-note">With Love, The Gupta &amp; Tyagi Families</p>
        <button
          type="button"
          className="replay-doors-btn"
          onClick={() => setDoorsOpen(false)}
        >
          Replay Palace Entrance
        </button>
      </footer>
    </div>
  );
}
