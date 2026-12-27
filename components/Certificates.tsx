'use client'
import { useState } from 'react'
import Image from 'next/image'
import { HiExternalLink, HiX } from 'react-icons/hi'
import { BsCalendar3, BsClock,  } from 'react-icons/bs'
import { MdVerified, MdSchool } from 'react-icons/md'
import { SiReact, SiNextdotjs, SiTypescript } from 'react-icons/si'
import { SiAlx } from "react-icons/si";

const certs = [
  {
    issuer: 'Egerton University',
    date: '27 Nov 2026',
    duration: "Bachelor's Degree",
    title: 'BSc in Computer Science',
    desc: 'Undergraduate degree in Computer Science, covering the theory and practice of building reliable software, from core algorithms to databases, networking and modern web development.',
    skills: ['Algorithms', 'Database Systems', 'Software Engineering', 'Web Development', 'Computer Networks'],
    accent: '#7B1E2B',
    accentLight: '#F8E1E4',
    Icon: MdSchool,
    // Place this file in your /public/certificates folder
    certificateImage: '/certificates/degree.jpeg',
  },
  {
    issuer: 'ALX Africa',
    date: '30 Jun 2025',
    duration: '12 weeks',
    title: 'Professional Foundations',
    desc: 'Learn key leadership and professional skills that will help you navigate and succeed in the workplace. Covers communication, teamwork, problem-solving, and career readiness.',
    skills: ['Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Career Readiness', 'Workplace Ethics'],
    accent: '#1B4332',
    accentLight: '#D8F3DC',
    Icon: SiAlx,
    // credential: 'ALX-PF-2025',
    // Place this file in your /public/certificates folder
    certificateImage: '/certificates/professional-foundations.png',
  },
  {
    issuer: 'ALX Africa',
    date: 'In Progress',
    duration: 'Advanced Track',
    title: 'Front End Pro Dev',
    desc: 'Master advanced front-end technologies like React, Next.js, and TypeScript to build responsive and dynamic user interfaces at a professional level.',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI', 'Dynamic Interfaces'],
    accent: '#F4A000',
    accentLight: '#FFF3CD',
    Icon: SiAlx,
    // credential: 'ALX-FEPD-2025',
    // Place this file in your /public/certificates folder
    certificateImage: '/certificates/frontend-prodev.png',
    techIcons: [
      { Icon: SiReact,      label: 'React'      },
      { Icon: SiNextdotjs,  label: 'Next.js'    },
      { Icon: SiTypescript, label: 'TypeScript'  },
    ],
  },
]

export default function Certificates() {
  const [activeCert, setActiveCert] = useState<{ title: string; image: string } | null>(null)

  return (
    <section id="certificates" className="section">
      <div className="container">

        {/* ── Header ── */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="label" style={{ justifyContent: 'center' }}>Achievements</div>
          <h2 className="section-title">
            My <span className="italic">Certificates</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 15, maxWidth: 480, margin: '0 auto' }}>
            My degree from Egerton University, alongside certifications earned through ALX Africa&apos;s rigorous, project-based software engineering programme.
          </p>
        </div>

        {/* ── Certificate Cards ── */}
        <div className="cert-grid">
          {certs.map(({ issuer, date, duration, title, desc, skills, accent, accentLight, Icon, techIcons, certificateImage }) => (
            <div key={title} className="cert-card">

              {/* Top colour bar is already handled by cert-card::before in CSS */}

              {/* Issuer + date row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: accentLight,
                  color: accent,
                  borderRadius: 100,
                  padding: '5px 14px',
                  fontSize: 12,
                  fontWeight: 700,
                }}>
                  <Icon size={13} />
                  {issuer}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 3 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-muted)' }}>
                    <BsCalendar3 size={10} />
                    {date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-muted)' }}>
                    <BsClock size={10} />
                    {duration}
                  </div>
                </div>
              </div>

              {/* Title with verified icon */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                <MdVerified size={22} color={accent} style={{ flexShrink: 0, marginTop: 1 }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, margin: 0 }}>
                  {title}
                </h3>
              </div>

              <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 20 }}>
                {desc}
              </p>

              {/* Tech icons row (only for Front End cert) */}
              {techIcons && (
                <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                  {techIcons.map(({ Icon: TIcon, label }) => (
                    <div key={label} style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      background: 'var(--section-alt)',
                      border: '1px solid var(--border)',
                      borderRadius: 100, padding: '5px 12px',
                      fontSize: 12, fontWeight: 600, color: 'var(--text-muted)',
                    }}>
                      <TIcon size={12} color="var(--green)" />
                      {label}
                    </div>
                  ))}
                </div>
              )}

              {/* Skill tags */}
              <div className="cert-skills">
                {skills.map((s) => (
                  <span key={s} style={{
                    background: accentLight,
                    color: accent,
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '3px 10px',
                    borderRadius: 100,
                  }}>
                    {s}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="cert-footer">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {/* <BsImage size={11} color="var(--text-muted)" /> */}
                  <span style={{ fontFamily: 'monospace', fontSize: 11 }}>
                    {/* ID: {credential} */}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert({ title, image: certificateImage })}
                  className="cert-view-btn"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}
                >
                  View Certificate <HiExternalLink size={12} />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* ── ALX Programme note ── */}
        <div style={{
          textAlign: 'center',
          marginTop: 48,
          padding: '28px 40px',
          background: 'var(--section-alt)',
          borderRadius: 16,
          border: '1px solid var(--border)',
          maxWidth: 580,
          margin: '48px auto 0',
        }}>
          <div style={{
            width: 44, height: 44,
            background: 'var(--green-light)',
            borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px',
            color: 'var(--green)',
          }}>
            <SiAlx  size={22} />
          </div>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.1rem',
            color: 'var(--text)',
            lineHeight: 1.6,
            marginBottom: 10,
          }}>
            &ldquo;Learning never exhausts the mind ;it only ignites it further.&rdquo;
          </p>
          {/* <p style={{ color: 'var(--amber)', fontSize: 13, fontWeight: 600 }}>
            ALX Africa Software Engineering Programme · Cohort 2024–2025 🌍
          </p> */}
        </div>

      </div>

      {/* ── Lightbox Modal ── */}
      {activeCert && (
        <div
          onClick={() => setActiveCert(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: 900,
              width: '100%',
              maxHeight: '90vh',
              background: 'var(--section)',
              borderRadius: 16,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 20px',
              borderBottom: '1px solid var(--border)',
            }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', margin: 0 }}>
                {activeCert.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close"
                style={{
                  background: 'var(--section-alt)',
                  border: '1px solid var(--border)',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--text)',
                  flexShrink: 0,
                }}
              >
                <HiX size={16} />
              </button>
            </div>

            {/* Image */}
            <div style={{
              position: 'relative',
              width: '100%',
              flex: 1,
              minHeight: 300,
              maxHeight: 'calc(90vh - 120px)',
              background: '#000',
            }}>
              <Image
                src={activeCert.image}
                alt={activeCert.title}
                fill
                sizes="900px"
                style={{ objectFit: 'contain' }}
              />
            </div>

            {/* Footer */}
            <div style={{
              padding: '14px 20px',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}>
              <a
                href={activeCert.image}
                download
                className="cert-view-btn"
              >
                Download Certificate <HiExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}