'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

/* ===== TREE SVG ICON ===== */
function TreeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 4C28 12 18 18 18 28c0 6 4 11 9 13v15h-8c-1 0-2 1-2 2s1 2 2 2h26c1 0 2-1 2-2s-1-2-2-2h-8V41c5-2 9-7 9-13C46 18 36 12 32 4z" />
      <circle cx="32" cy="28" r="8" opacity="0.15" />
    </svg>
  )
}

/* ===== CAROUSEL COMPONENT ===== */
function Carousel({ slides, autoPlay = true, interval = 4000 }) {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % slides.length)
  }, [slides.length])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (autoPlay && slides.length > 1) {
      timerRef.current = setInterval(next, interval)
      return () => clearInterval(timerRef.current)
    }
  }, [autoPlay, interval, next, slides.length])

  const handleManual = (fn) => {
    clearInterval(timerRef.current)
    fn()
    if (autoPlay) {
      timerRef.current = setInterval(next, interval)
    }
  }

  return (
    <div className="carousel-container">
      <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, i) => (
          <div key={i} className="carousel-slide">
            {slide.image ? (
              <img src={slide.image} alt={slide.alt || ''} />
            ) : (
              <span>{slide.placeholder || `Photo ${i + 1}`}</span>
            )}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <div className="carousel-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === current ? 'active' : ''}`}
                onClick={() => handleManual(() => setCurrent(i))}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={() => handleManual(prev)} aria-label="Previous">‹</button>
            <button className="carousel-btn" onClick={() => handleManual(next)} aria-label="Next">›</button>
          </div>
        </>
      )}
    </div>
  )
}

/* ===== DATA ===== */
const featuredPubs = [
  {
    year: '2025',
    authors: 'Chun, S.J., An, J.Y., Paik, J., An, S.J.L.',
    title: 'Digital Games for Cognitive Enhancement in Healthy Older Adults: A Scoping Review',
    journal: 'Games For Health Journal',
    doi: 'https://doi.org/10.1177/2161783X251397928',
    azwie: true,
  },
  {
    year: '2023',
    authors: 'Jang, Y., An, J.Y., Paik, J.',
    title: 'Artificial Neural Network Analysis for Prediction of Community Care Design Research in Spatial and Environmental Areas in Korea',
    journal: 'International Journal of Advanced Culture Technology, 11(2), 249-255',
    doi: '#',
    azwie: true,
  },
  {
    year: '2020',
    authors: 'An, J.Y., Cha, S., Moon, H.',
    title: 'A Case Study of u-Healthcare Service from a Humanistic Convergence Perspective',
    journal: 'Korean Journal of Converging Humanities, 8(1), 123-139',
    doi: '#',
    azwie: true,
  },
  {
    year: '2019',
    authors: 'An, J.Y., Moon, H., Cha, S.',
    title: 'Health Literacy, Depression, and Stress Among Chinese Immigrants in South Korea',
    journal: 'Public Health Nursing, 36(5), 603-614',
    doi: '#',
    azwie: true,
  },
]

const morePubs = [
  // 2016-2018
  { year: '2018', authors: 'Garza, C.M., Nigg, C.R., Konishi, M., An, J.Y., et al.', title: 'Risk and Protective Factors of Alcohol Use Identified by Community Providers and Stakeholders in Hawai\'i', journal: 'Hawai\'i Journal of Medicine & Public Health, 77(8)' },
  { year: '2017', authors: 'An, J.Y., Nigg, C.R.', title: 'The Promise of an Augmented Reality Game \u2013 Pok\u00e9mon GO', journal: 'Annals of Translational Medicine, 5(Suppl 1), S11' },
  { year: '2017', authors: 'Wortley, D., An, J.Y., Nigg, C.R.', title: 'Wearable Technologies, Health and Well-being: A Case Review', journal: 'Digital Medicine, 3(1), 11-17' },
  { year: '2017', authors: 'Wortley, D., An, J.Y., Heshmati, A.', title: 'Tackling the Challenge of the Aging Society', journal: 'Health Informatics Research, 23(2), 87-93' },
  { year: '2017', authors: 'Nigg, C.R., Mateo, D.J., An, J.Y.', title: 'Pok\u00e9mon Go May Increase Physical Activity and Decrease Sedentary Behaviors', journal: 'American Journal of Public Health, 107(1), 37-38' },
  { year: '2016', authors: 'Song, T.M., An, J.Y., Hayman, L.L., et al.', title: 'Stress, Depression, and Lifestyle Behaviors in Korean Adults', journal: 'Behavioral Medicine, 42(2), 72-81' },
  { year: '2016', authors: 'An, J.Y., Cha, S., Moon, H., et al.', title: 'Factors Affecting Job Satisfaction of Immigrant Korean Nurses', journal: 'Journal of Transcultural Nursing, 27(2), 126-135' },
  { year: '2016', authors: 'Kim, P., An, J.Y.', title: 'Stanford SMILE: A Research Initiative for Digital Health Innovation', journal: 'Stanford University Research Report' },
  // 2013-2015
  { year: '2015', authors: 'An, J.Y., Hong, H.J., et al.', title: 'Health Status of Multicultural Families in Korea', journal: 'Journal of Community Health Nursing' },
  { year: '2015', authors: 'Sung, Y.J., An, J.Y., Kim, S.T.', title: 'Checklist Development for Long-term Care Facility Design', journal: 'Journal of Integrated Design Research' },
  { year: '2015', authors: 'Kim, Y.K., et al.', title: 'Weight Control Methods and Their Effectiveness', journal: 'Journal of Korean Public Health' },
  { year: '2014', authors: 'Lee, N.J., An, J.Y., et al.', title: 'Patient Safety Competency Among Nursing Students', journal: 'Journal of Nursing Education' },
  { year: '2014', authors: 'An, J.Y., Jang, H., Paik, J.', title: 'Social Network Analysis of Health Information Dissemination', journal: 'Healthcare Informatics Research' },
  { year: '2014', authors: 'Jang, H., An, J.Y.', title: 'Social Network Analysis of Elders\' Health Literacy', journal: 'Journal of Korean Gerontological Nursing' },
  { year: '2014', authors: 'Paik, J., Sung, Y., et al.', title: 'Evidence-based Healthcare Design: A Systematic Review', journal: 'Archives of Design Research' },
  { year: '2014', authors: 'Song, T.M., Song, J., An, J.Y., et al.', title: 'Psychological Factors Associated with Internet Suicide', journal: 'Journal of Mental Health' },
  { year: '2013', authors: 'Lee, H.K., Choi, H.K., An, J.Y.', title: 'Impact of Health Condition on Work Performance', journal: 'Journal of Occupational Health' },
  { year: '2013', authors: 'An, J.Y., Kim, K.K., et al.', title: 'Health Promotion Research Methodology: A Systematic Approach', journal: 'Journal of Korean Academy of Nursing' },
  { year: '2013', authors: 'Song, T.M., Song, J., An, J.Y., Jin, D.', title: 'Multivariate Analysis of Suicide Risk Factors', journal: 'Journal of Public Health' },
  { year: '2013', authors: 'Yeoun, M.H., An, J.Y., Jung, E.', title: 'Design Improvement of the CADY Website for Adolescent Health', journal: 'Journal of Integrated Design Research' },
  { year: '2013', authors: 'Song, T.M., Jin, D., et al.', title: 'Comparative Analysis of Suicide by Age Groups', journal: 'Health and Social Welfare Review' },
  { year: '2013', authors: 'Kim, K.S., Kim, K.K., et al.', title: 'Effects of Role Relationship on Abortion Decision-Making', journal: 'Women & Health' },
  { year: '2013', authors: 'Sung, Y., An, J.Y., Paik, J.', title: 'Supportive Design for Healing Environments in Healthcare', journal: 'Archives of Design Research' },
  // 2009-2012
  { year: '2012', authors: 'Kim, K.K., Jekarl, J., et al.', title: 'Health Promotion Research Directions for the 21st Century', journal: 'Journal of Korean Academy of Nursing' },
  { year: '2012', authors: 'Song, T.M., An, J.Y., et al.', title: 'Autoregressive Cross-lagged Analysis of Nicotine Dependence', journal: 'Journal of Substance Abuse' },
  { year: '2012', authors: 'An, J.Y., Park, T.J., et al.', title: 'Publicness of Healthcare Design in Korea', journal: 'Archives of Design Research' },
  { year: '2012', authors: 'Sung, Y.J., An, J.Y., et al.', title: 'Integrated u-Healthcare Design Framework', journal: 'Journal of Integrated Design Research' },
  { year: '2012', authors: 'Song, T.M., An, J.Y., Sohn, A.', title: 'u-Health Service Implementation in the Public Sector', journal: 'Healthcare Informatics Research' },
  { year: '2012', authors: 'Jang, H.R., Lee, Y.S., An, J.Y.', title: 'Social Network Analysis of Health Care Information Sharing', journal: 'Journal of Korean Society of Health Informatics' },
  { year: '2011', authors: 'An, J.Y., Yom, Y., Ruggiero, J.P.', title: 'Organizational Culture, Quality of Work Life, and Organizational Effectiveness in Korean University Hospitals', journal: 'Journal of Transcultural Nursing, 22(1), 22-30' },
  { year: '2010', authors: 'Song, T.M., Lee, J.Y., An, J.Y.', title: 'Changes in Smoking Practices: A Longitudinal Study', journal: 'Journal of Preventive Medicine and Public Health' },
  { year: '2009', authors: 'An, J.Y., Hayman, L.L., Park, Y., et al.', title: 'Web-based Weight Management Programs for Children and Adolescents', journal: 'Advances in Nursing Science, 32(3), 222-240' },
  // 2005-2008
  { year: '2007', authors: 'An, J.Y., Hayman, L.L., Panniers, T.L., Carty, B.', title: 'Theory Development in Nursing and Healthcare Informatics', journal: 'Advances in Nursing Science, 30(3), E37-49' },
  { year: '2006', authors: 'An, J.Y.', title: 'ICTAM: An Integrated Conceptual Framework to Improve Explanatory Power of Technology Acceptance Models', journal: 'Studies in Health Technology and Informatics' },
  { year: '2005', authors: 'Ryu, H., An, J.Y., Kobayashi, M.', title: 'Home Health Nursing in Korea: A Comparative Perspective', journal: 'Nursing and Health Sciences' },
  { year: '2005', authors: 'Song, T.M., Um, K.H., An, J.Y.', title: 'Evaluation Model for Health Information Websites', journal: 'Journal of Korean Society of Medical Informatics' },
  // 1998-2004
  { year: '2000', authors: 'An, J.Y.', title: 'Analysis of Health Counseling by Internet', journal: 'Journal of Korean Community Nursing' },
  { year: '1999', authors: 'Kim, Y.I., Park, Y.I., An, J.Y.', title: 'Index Measurement for School Health Programs', journal: 'Journal of Korean Academy of Nursing' },
  { year: '1999', authors: 'Kim, Y.I., An, J.Y.', title: 'School Health Education Patterns in Korea', journal: 'Journal of Korean School Health' },
  { year: '1998', authors: 'Lee, S.W., et al.', title: 'Web-based Database Program for Korean Health Data Management', journal: 'Journal of Korean Society of Medical Informatics' },
]

const featuredGrants = [
  { role: 'Co-Principal Investigator', title: 'Big Data to Knowledge Discovery for Interdisciplinary Research', source: 'Rutgers University \u2013 Provost\'s Multidisciplinary Grants', period: '2018 \u2013 2019', type: 'Co-PI' },
  { role: 'Principal Investigator', title: 'Health Promotion for Multicultural Families', source: 'National Medical Center Research Grant, Seoul, Korea', period: '2013', type: 'PI' },
  { role: 'Principal Investigator', title: 'Migration of Korean Nurses: Focus on Acculturation, Life Satisfaction, and Job Satisfaction', source: 'Rutgers University College of Nursing', period: '2019', type: 'PI' },
  { role: 'Principal Researcher', title: 'Ubiquitous Healthcare Design / Community Health Design for Elders', source: 'National Research Foundation of Korea', period: '2012 \u2013 2022', type: 'PI' },
]

const moreGrants = [
  { role: 'Principal Investigator', title: 'Development of Clinical Practice Guidelines for Childhood Obesity', source: 'Rutgers University', period: '2008 \u2013 2009', type: 'PI' },
  { role: 'Principal Investigator', title: 'Internet-based Weight Management Programs', source: 'Rutgers University', period: '2007 \u2013 2008', type: 'PI' },
  { role: 'Principal Investigator', title: 'Consumers\' Health Information Usage on Internet', source: 'KIHASA (Korea Institute for Health and Social Affairs)', period: '2004 \u2013 2005', type: 'PI' },
  { role: 'Principal Investigator', title: 'Dean\'s Grant \u2014 Testing Acceptance of Health Information Technology', source: 'New York University', period: '2003 \u2013 2004', type: 'PI' },
  { role: 'Consultant', title: 'Efficacy Intervention for Research Careers', source: 'NIH / Rutgers University', period: '2008 \u2013 2010', type: 'Consultant' },
  { role: 'Consultant', title: 'Weight Gain Among Psychiatric Patients', source: 'Elmhurst Hospital Center', period: '2009 \u2013 2010', type: 'Consultant' },
]

const awards = [
  { year: '2018', title: 'Rutgers Global Event Co-Sponsorship Award', source: 'Rutgers University' },
  { year: '2018', title: 'Open and Affordable Textbooks Award', source: 'Rutgers University Libraries' },
  { year: '2013', title: 'Best Paper Award, MITA2013', source: 'Bali, Indonesia' },
  { year: '2008', title: 'Faculty Research Award', source: 'Rutgers University College of Nursing' },
  { year: '2007', title: 'Provost\'s Tenure Track Faculty Travel Award', source: 'Rutgers University' },
  { year: '2006', title: 'Doctoral Valedictorian Award', source: 'New York University' },
  { year: '2005', title: 'Peer-Reviewed Poster Presentation Award', source: 'University of Maryland' },
  { year: '2004', title: 'Rudin Family Student Award', source: 'New York University' },
  { year: '2004', title: 'Travel Award for Student Research', source: 'New York University' },
  { year: '2004', title: 'First Prize, Special Student Poster Session', source: 'Eastern Nursing Research Society (ENRS)' },
]

const fellowships = [
  { year: '2018', title: 'Cohort of Engaged Civic Learning Faculty Fellows', source: 'Rutgers University' },
  { year: '2017', title: 'PCNA Annual Symposium Scholarship', source: 'Denver, CO' },
  { year: '2016', title: 'Global Cardiovascular Nurses Leadership Forum', source: 'Barcelona, Spain' },
  { year: '2004', title: 'Summer Institute in Nursing Informatics', source: 'University of Maryland' },
  { year: '2002\u20132005', title: 'Dean\'s Fellow', source: 'NYU Steinhardt School' },
  { year: '1998\u20131999', title: 'Graduate School Fellowship', source: 'Seoul National University' },
  { year: '1995\u20131997', title: 'Academic Scholarship', source: 'Korea University' },
]

const books = [
  { year: '2018', title: 'Healthcare Message Design Toward Social Communication', publisher: 'InTechOpen', type: 'Book Chapter' },
  { year: '2014', title: 'Value Stream Mapping', publisher: 'Inje University Press', type: 'Book' },
  { year: '2007', title: 'Profile in Practice, Conceptual Foundations of Professional Nursing (4th ed.)', publisher: 'Mosby-Elsevier', type: 'Book Chapter' },
]

const lectures = [
  { year: '2016', title: 'Healthcare Design and Infection Control', venue: '3M Korea / Seoul National University' },
  { year: '2015', title: 'A Case of Convergence in Healthcare', venue: 'UMass-Boston' },
  { year: '2015', title: '2015 MERS Epidemic and Public Health Response', venue: 'APAN, Kuala Lumpur, Malaysia' },
  { year: '2007', title: 'Nursing Informatics and Its Theoretical Foundations', venue: 'Englewood Hospital / William Paterson University' },
]

const professionalService = {
  editorialBoards: [
    { journal: 'PLOS ONE', period: '2018\u20132020' },
    { journal: 'Journal of Integrated Design Research', period: '2014\u2013Present' },
    { journal: 'Healthcare Informatics Research', period: '2012\u20132016' },
  ],
  reviewerJournals: [
    'Women & Health',
    'Int\'l J Quality in Health Care',
    'PLOS ONE',
    'Research in Nursing and Health',
    'BMC Health Service Research',
    'Int\'l J Medical Informatics',
    'Healthcare Informatics Research',
    'Nursing and Health Sciences',
    'Archives of Design Research',
    'J Korea Society Health Informatics',
    'J Integrated Design Research',
    'J Medical Internet Research',
    'J Marriage and Family',
    'Social Science & Medicine',
  ],
  committees: [
    { year: '2010\u20132011', title: 'International Affairs Committee', org: 'AMIA' },
    { year: '2007', title: 'NI Working Group Nominating Committee', org: 'AMIA' },
    { year: '2006', title: 'Student Award Judge, NI2006', org: 'NI2006 Conference' },
    { year: '2005', title: 'Conference Planning Committee', org: 'Eastern Nursing Research Society (ENRS)' },
  ],
}

const communityData = [
  {
    key: 'cultural',
    icon: '🌏',
    title: 'Cultural Diversity',
    description: 'Promoting cross-cultural understanding through research on immigrant health, multicultural family wellness, and global health communication.',
    slides: [
      { placeholder: 'Cultural diversity event photo' },
      { placeholder: 'Multicultural families program' },
      { placeholder: 'Global health initiative' },
      { placeholder: 'Cross-cultural workshop' },
    ],
  },
  {
    key: 'youth',
    icon: '🌱',
    title: 'Youth Development',
    description: 'Supporting youth mental health, digital literacy, and well-being through innovative programs addressing depression, anxiety, and healthy development.',
    slides: [
      { placeholder: 'Youth development program' },
      { placeholder: 'Mental health workshop' },
      { placeholder: 'Student mentoring session' },
      { placeholder: 'Youth empowerment event' },
    ],
  },
  {
    key: 'minority',
    icon: '🤝',
    title: 'Minority Advocacy',
    description: 'Advancing health equity and social justice for underserved communities, including immigrant populations, ethnic minorities, and LGBTQ+ individuals.',
    slides: [
      { placeholder: 'Community advocacy event' },
      { placeholder: 'Health equity initiative' },
      { placeholder: 'Minority health screening' },
      { placeholder: 'Advocacy campaign' },
    ],
  },
  {
    key: 'volunteer',
    icon: '💚',
    title: 'Volunteering',
    description: 'Mobilizing volunteers and resources to deliver direct community support, health education, and grassroots engagement programs.',
    slides: [
      { placeholder: 'Volunteer event' },
      { placeholder: 'Community outreach' },
      { placeholder: 'Health education session' },
      { placeholder: 'Fundraising event' },
    ],
  },
]

const focusAreas = [
  'Immigrant & Multicultural Mental Health',
  'Domestic Violence',
  'LGBTQ+ Health',
  'Youth Depression & Anxiety',
  'Health Informatics',
  'Digital Health Interventions',
]

const academicAppointments = [
  { icon: '🗽', name: 'New York University' },
  { icon: '🌲', name: 'Stanford University' },
  { icon: '🔴', name: 'Rutgers University' },
  { icon: '🏫', name: 'Seoul National University' },
  { icon: '🌺', name: 'University of Hawai\u2019i' },
]

const globalExperience = [
  { name: 'World Health Organization', abbr: 'WHO' },
  { name: 'Korea International Cooperation Agency', abbr: 'KOICA' },
  { name: 'Korea National Institute of Health', abbr: 'KNIH' },
  { name: 'Korea Disease Control and Prevention Agency', abbr: 'KDCA' },
  { name: 'Korea Institute for Health and Social Affairs', abbr: 'KIHASA' },
]

const educationData = [
  { degree: 'MS — Mental Health Counseling', school: 'University of Pennsylvania, Graduate School of Education', year: 'Summer 2026 – Present', current: true },
  { degree: 'PhD — Research & Theory Development in Nursing & Health Sciences', school: 'New York University, College of Nursing', year: 'September 2005', note: 'Doctoral Valedictorian Award, 2005–2006' },
  { degree: 'MPH — Epidemiology & Biostatistics', school: 'Seoul National University, Graduate School of Public Health', year: 'February 2000' },
  { degree: 'BSN — Nursing', school: 'Korea University, College of Nursing', year: 'February 1998' },
]

const mediaItems = [
  { title: 'Media Feature — Coming Soon', description: 'News coverage and media appearances showcasing the foundation\'s work.', date: 'Placeholder' },
  { title: 'Media Feature — Coming Soon', description: 'Interviews, press coverage, and documentary features.', date: 'Placeholder' },
  { title: 'Media Feature — Coming Soon', description: 'Conference presentations and public engagements.', date: 'Placeholder' },
]

/* ===== MAIN PAGE ===== */
export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showAllPubs, setShowAllPubs] = useState(false)
  const [showAllGrants, setShowAllGrants] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [showAllPubs, showAllGrants])

  const scrollTo = (id) => {
    setMobileOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#hero" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>
          <TreeIcon className="tree-icon" />
          Azwie Foundation
        </a>
        <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {['About', 'Appointments', 'Academic', 'Community', 'Media', 'Education', 'Contact'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} onClick={(e) => { e.preventDefault(); scrollTo(item.toLowerCase()) }}>
                {item}
              </a>
            </li>
          ))}
        </ul>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <span style={mobileOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
          <span style={mobileOpen ? { opacity: 0 } : {}} />
          <span style={mobileOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-tree">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="28" r="22" fill="#C5D9A4" opacity="0.5"/>
              <circle cx="30" cy="24" r="12" fill="#7BAF4C" opacity="0.6"/>
              <circle cx="50" cy="24" r="12" fill="#7BAF4C" opacity="0.6"/>
              <circle cx="40" cy="18" r="12" fill="#4A7C2E" opacity="0.5"/>
              <rect x="38" y="38" width="4" height="22" rx="2" fill="#6B5B4A"/>
              <ellipse cx="40" cy="62" rx="10" ry="3" fill="#C5D9A4" opacity="0.3"/>
            </svg>
          </div>
          <h1><strong>Azwie</strong> Foundation</h1>
          <p className="hero-tagline">Bridging Health, Culture, and Community</p>
          <p className="hero-tagline-kr">건강, 문화, 그리고 지역사회를 연결합니다</p>
          <div className="hero-scroll-hint">
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>
              Explore Our Work <span className="scroll-arrow">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT — MISSION & IMPACT */}
      <section className="about" id="about">
        <div className="section-container">
          <div className="section-label reveal">About the Foundation</div>
          <div className="section-title reveal">Advancing Global Health<br />Through Research &amp; Service</div>
        </div>
        <div className="about-grid">
          <div className="about-image-wrapper reveal">
            <div className="about-image-placeholder">
              <span>Foundation Photo</span>
            </div>
            <div className="about-accent-shape" />
          </div>
          <div className="about-text reveal">
            <h3>Our Mission</h3>
            <p>
              The Azwie Foundation is dedicated to improving health outcomes through interdisciplinary research, education, and community engagement. Founded by <strong>Dr. Ji-Young An, PhD, MPH, BSN</strong>, the Foundation bridges academic expertise with real-world impact — particularly for immigrant communities, multicultural families, and underserved populations.
            </p>
            <p>
              With deep roots in both Korean and American public health systems, the Foundation draws on decades of academic experience at institutions including New York University, Stanford University, Seoul National University, and Rutgers University, as well as global partnerships with organizations such as the WHO, KOICA, and Korea&apos;s National Institute of Health.
            </p>
            <p>
              Clinical services will be provided after licensure. The Foundation is currently pursuing a Master&apos;s in Mental Health Counseling at the University of Pennsylvania (Summer 2026–).
            </p>
            <div className="focus-areas">
              {focusAreas.map(area => (
                <span key={area} className="focus-pill">
                  <span className="focus-dot" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="credentials-section" id="credentials">
        <div className="section-container">
          <div className="section-label reveal">Credentials</div>
          <div className="section-title reveal">Founded on Decades<br />of Research &amp; Service</div>
        </div>
        <div className="credentials-grid reveal">
          <div className="credential-card">
            <div className="card-icon">🎓</div>
            <h4>Education</h4>
            <p>PhD — NYU<br />MPH — Seoul National<br />MS — UPenn<br />BSN — Korea University</p>
          </div>
          <div className="credential-card">
            <div className="card-icon">📚</div>
            <h4>Publications</h4>
            <p>50+ peer-reviewed articles in international journals</p>
          </div>
          <div className="credential-card">
            <div className="card-icon">🌍</div>
            <h4>Global Reach</h4>
            <p>WHO, KOICA, KNIH, KDCA, KIHASA</p>
          </div>
          <div className="credential-card">
            <div className="card-icon">🏛</div>
            <h4>Academic Posts</h4>
            <p>NYU, Stanford, Rutgers, Seoul National, UH</p>
          </div>
        </div>
      </section>

      {/* ACADEMIC APPOINTMENTS & GLOBAL EXPERIENCE */}
      <section className="appointments-section" id="appointments">
        <div className="section-container reveal">
          <div className="section-label">Academic Activities</div>
          <div className="section-title">Academic Appointments<br />&amp; Global Experience</div>
        </div>
        <div className="academic-cols">
          <div className="reveal">
            <h3 className="academic-col-title">교수 경력 | Academic Appointments</h3>
            <div className="appointments-list">
              {academicAppointments.map((item, i) => (
                <div key={i} className="appointment-item">
                  <div className="univ-icon">{item.icon}</div>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal">
            <h3 className="academic-col-title">글로벌 경력 | Global Experience</h3>
            <div className="global-list">
              {globalExperience.map((item, i) => (
                <div key={i} className="global-item">
                  <div className="org-name">{item.name}</div>
                  <div className="org-abbr">{item.abbr}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC ACTIVITIES */}
      <section className="academic" id="academic">
        <div className="section-container reveal">
          <div className="section-label">Research &amp; Publications</div>
          <div className="section-title">Peer-Reviewed Research</div>
          <p className="section-desc">
            A body of peer-reviewed scholarship spanning health informatics, public health, nursing science, and healthcare design.
          </p>
        </div>

        <div className="academic-content">
          {/* 1. Featured Publications */}
          <h3 className="subsection-title reveal">Featured Publications &mdash; Azwie Foundation Affiliated</h3>
          <div className="pub-featured">
            {featuredPubs.map((pub, i) => (
              <div key={i} className="pub-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="pub-year">{pub.year}</div>
                <div className="pub-authors">{pub.authors}</div>
                <div className="pub-title">{pub.title}</div>
                <div className="pub-journal">{pub.journal}</div>
                {pub.azwie && (
                  <span className="azwie-badge">Azwie Foundation</span>
                )}
                {pub.doi && (
                  <a
                    className="pub-link"
                    href={pub.doi}
                    {...(pub.doi !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    View Paper &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* 2. Books & Book Chapters */}
          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Books &amp; Book Chapters</h3>
          <div className="books-grid">
            {books.map((b, i) => (
              <div key={i} className="book-card reveal">
                <div className="book-type">{b.type}</div>
                <div className="book-title">{b.title}</div>
                <div className="book-publisher">{b.publisher}, {b.year}</div>
              </div>
            ))}
          </div>

          {/* 3. Additional Publications grouped by year */}
          <div style={{ marginTop: '3rem' }}>
            <h3 className="subsection-title reveal">Additional Publications</h3>
            {(() => {
              const yearGroups = [
                { label: '2016\u20132018', pubs: morePubs.filter(p => p.year >= '2016' && p.year <= '2018') },
                { label: '2013\u20132015', pubs: morePubs.filter(p => p.year >= '2013' && p.year <= '2015') },
                { label: '2009\u20132012', pubs: morePubs.filter(p => p.year >= '2009' && p.year <= '2012') },
                { label: '2005\u20132008', pubs: morePubs.filter(p => p.year >= '2005' && p.year <= '2008') },
                { label: '1998\u20132004', pubs: morePubs.filter(p => p.year >= '1998' && p.year <= '2004') },
              ]
              const allVisible = showAllPubs
              let count = 0
              return yearGroups.map((group) => {
                if (group.pubs.length === 0) return null
                const items = group.pubs.map((pub) => {
                  count++
                  if (!allVisible && count > 10) return null
                  return (
                    <li key={`${pub.year}-${pub.title.substring(0,20)}`} className="pub-list-item reveal">
                      <span className="pub-item-year">{pub.year}</span>
                      <span className="pub-item-authors">{pub.authors}</span>
                      <span className="pub-item-title">{pub.title}</span>
                      <span className="pub-item-journal">{pub.journal}</span>
                    </li>
                  )
                }).filter(Boolean)
                if (items.length === 0) return null
                return (
                  <div key={group.label} className="year-group reveal">
                    <div className="year-group-header">
                      <span className="year-badge">{group.label}</span>
                      <hr className="year-rule" />
                    </div>
                    <ul className="pub-list">{items}</ul>
                  </div>
                )
              })
            })()}
          </div>

          <button
            className="show-more-btn reveal"
            onClick={() => setShowAllPubs(!showAllPubs)}
          >
            {showAllPubs ? 'Show Less' : `View All Publications (${morePubs.length} total)`}
          </button>

          {/* 4. Research Grants */}
          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Research Grants</h3>
          <div className="grants-grid">
            {featuredGrants.map((g, i) => (
              <div key={i} className="grant-card reveal">
                <div className="grant-role">{g.role}</div>
                <div className="grant-title">{g.title}</div>
                <div className="grant-source">{g.source}</div>
                <div className="grant-period">{g.period}</div>
              </div>
            ))}
            {showAllGrants && moreGrants.map((g, i) => (
              <div key={`more-${i}`} className="grant-card reveal">
                <div className="grant-role">{g.role}</div>
                <div className="grant-title">{g.title}</div>
                <div className="grant-source">{g.source}</div>
                <div className="grant-period">{g.period}</div>
              </div>
            ))}
          </div>
          <button
            className="show-more-btn reveal"
            onClick={() => setShowAllGrants(!showAllGrants)}
          >
            {showAllGrants ? 'Show Less' : `View All Grants (${featuredGrants.length + moreGrants.length} total)`}
          </button>

          {/* 5. Awards & Honors */}
          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Awards &amp; Honors</h3>
          <div className="awards-grid">
            {awards.map((a, i) => (
              <div key={i} className="award-card reveal">
                <div className="award-year">{a.year}</div>
                <div className="award-title">{a.title}</div>
                <div className="award-source">{a.source}</div>
              </div>
            ))}
          </div>

          {/* 6. Fellowships & Scholarships */}
          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Fellowships &amp; Scholarships</h3>
          <div className="fellowships-list">
            {fellowships.map((f, i) => (
              <div key={i} className="fellowship-item reveal">
                <span className="fellowship-year">{f.year}</span>
                <span className="fellowship-title">{f.title}</span>
                <span className="fellowship-source">{f.source}</span>
              </div>
            ))}
          </div>

          {/* 7. Invited Lectures */}
          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Invited Lectures</h3>
          <div className="lectures-list">
            {lectures.map((l, i) => (
              <div key={i} className="lecture-item reveal">
                <span className="lecture-year">{l.year}</span>
                <span className="lecture-title">{l.title}</span>
                <span className="lecture-venue">{l.venue}</span>
              </div>
            ))}
          </div>

          {/* 8. Professional Service */}
          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Professional Service</h3>

          {/* Editorial Boards */}
          <h4 className="service-subtitle reveal">Editorial Boards</h4>
          <div className="service-boards">
            {professionalService.editorialBoards.map((eb, i) => (
              <div key={i} className="fellowship-item reveal">
                <span className="fellowship-title">{eb.journal}</span>
                <span className="fellowship-source">{eb.period}</span>
              </div>
            ))}
          </div>

          {/* Journal Reviewer */}
          <h4 className="service-subtitle reveal">Journal Reviewer</h4>
          <div className="service-pills reveal">
            {professionalService.reviewerJournals.map((j, i) => (
              <span key={i} className="focus-pill">
                <span className="focus-dot" />
                {j}
              </span>
            ))}
          </div>

          {/* Committee Memberships */}
          <h4 className="service-subtitle reveal">Committee Memberships</h4>
          <div className="lectures-list">
            {professionalService.committees.map((c, i) => (
              <div key={i} className="lecture-item reveal">
                <span className="lecture-year">{c.year}</span>
                <span className="lecture-title">{c.title}</span>
                <span className="lecture-venue">{c.org}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY ENGAGEMENT */}
      <section className="community" id="community">
        <div className="section-container reveal">
          <div className="section-label">Community Engagement</div>
          <div className="section-title">Making a Difference</div>
          <p className="section-desc">
            From cultural exchange programs to youth wellness initiatives, the Azwie Foundation brings research into action across four pillars of community engagement.
          </p>
        </div>

        <div className="community-content">
          <div className="community-categories">
            {communityData.map((cat) => (
              <div key={cat.key} className="community-card reveal">
                <div className="community-card-header">
                  <div className="community-card-icon">{cat.icon}</div>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                </div>
                <Carousel slides={cat.slides} interval={4500 + Math.random() * 1500} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section className="media" id="media">
        <div className="section-container reveal">
          <div className="section-label">Media Exposés</div>
          <div className="section-title">In the Spotlight</div>
          <p className="section-desc">
            Media coverage, interviews, and public appearances highlighting the foundation&apos;s impact and mission.
          </p>
        </div>

        <div className="media-grid">
          {mediaItems.map((item, i) => (
            <div key={i} className="media-card reveal">
              <div className="media-card-image">
                <span>Media Photo</span>
              </div>
              <div className="media-card-body">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="media-date">{item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education" id="education">
        <div className="section-container reveal">
          <div className="section-label">Education</div>
          <div className="section-title">학력 | Academic Background</div>
        </div>
        <div className="edu-timeline reveal">
          {educationData.map((edu, i) => (
            <div key={i} className={`edu-item${edu.current ? ' edu-item--current' : ''}`}>
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-school">{edu.school}</div>
              <div className="edu-year">{edu.year}</div>
              {edu.note && <div className="edu-note">{edu.note}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="section-container reveal">
          <div className="section-label">Get in Touch</div>
          <div className="section-title">Contact Us</div>
          <p className="section-desc">
            Interested in our work or looking to collaborate? We&apos;d love to hear from you.
          </p>
        </div>
        <div className="contact-inner reveal">
          <a href="mailto:Azwie.Foundation@gmail.com" className="contact-email">
            ✉ Azwie.Foundation@gmail.com
          </a>
          <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Azwie Foundation · Mount Laurel, New Jersey, USA
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Azwie Foundation. All rights reserved.
        </p>
      </footer>
    </>
  )
}
