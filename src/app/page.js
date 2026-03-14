'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Carousel from '@/components/Carousel';
import ScrollReveal from '@/components/ScrollReveal';
import LeafDivider from '@/components/LeafDivider';

/* ── Placeholder image sets for carousels ── */
const heroImages = [
  { caption: 'Foundation Event' },
  { caption: 'Community Gathering' },
  { caption: 'Academic Conference' },
  { caption: 'Volunteer Day' },
  { caption: 'Youth Program' },
];

const academicImages = [
  { caption: 'Research Presentation' },
  { caption: 'Publication Feature' },
  { caption: 'Conference Panel' },
  { caption: 'Academic Collaboration' },
];

const communityImages = {
  diversity: [
    { caption: 'Cultural Exchange Event' },
    { caption: 'Multicultural Health Program' },
    { caption: 'Community Gathering' },
    { caption: 'Cross-Cultural Workshop' },
  ],
  youth: [
    { caption: 'Youth Workshop' },
    { caption: 'Mentoring Session' },
    { caption: 'Student Program' },
    { caption: 'Educational Activity' },
  ],
  minority: [
    { caption: 'Advocacy Event' },
    { caption: 'Support Program' },
    { caption: 'Community Outreach' },
    { caption: 'Health Screening' },
  ],
  volunteering: [
    { caption: 'Volunteer Team' },
    { caption: 'Service Day' },
    { caption: 'Community Clean-up' },
    { caption: 'Donation Drive' },
  ],
};

const mediaImages = [
  { caption: 'News Feature' },
  { caption: 'Interview' },
  { caption: 'Press Coverage' },
];

/* ── Publications data ── */
const publications = [
  {
    year: '2025',
    entries: [
      'Chung, S.J., An, J.Y., Paik, J., An, S.J.L. Digital games for cognitive enhancement in healthy older adults: A scoping review. Games For Health Journal.',
    ],
  },
  {
    year: '2023',
    entries: [
      'Jang, Y., An, J.Y., Paik, J. Artificial neural network analysis for prediction of community care design research in spatial and environmental areas in Korea. International Journal of Advanced Culture Technology, 11(2), 249-255.',
    ],
  },
  {
    year: '2020',
    entries: [
      'An, J.Y., Cha, S., Moon, H. A case study of u-Healthcare service from a humanistic convergence perspective: Focusing on a pilot project of K public health center. Korean Journal of Converging Humanities, 8(1), 123-139.',
    ],
  },
  {
    year: '2019',
    entries: [
      'An, J.Y., Moon, H., Cha, S. Health literacy, depression, and stress among Chinese immigrants in South Korea. Public Health Nursing, 36(5), 603-614.',
    ],
  },
  {
    year: '2017-2018',
    entries: [
      'Garza, C.M., Nigg, C.R., Konishi, M., An, J.Y., et al. Risk and Protective Factors of Alcohol Use Identified by Community Providers in Hawai\'i. Hawai\'i Journal of Medicine & Public Health, 77(8).',
      'An, J.Y., Nigg, C.R. The promise of an augmented reality game – Pokémon GO. Annals of Translational Medicine, 5(Suppl 1), S11.',
      'Wortley, D., An, J.Y., Nigg, C.R. Wearable technologies, health and well-being: a case review. Digital Medicine, 3(1), 11-17.',
      'Wortley, D., An, J.Y., Heshmati, A. Tackling the challenge of the aging society through serious games and consumer technologies. Health Informatics Research, 23(2), 87-93.',
      'Nigg, C.R., Mateo, D.J., An, J.Y. Pokemon Go may increase physical activity and decrease sedentary behaviors. American Journal of Public Health, 107(1), 37-38.',
    ],
  },
  {
    year: '2014-2016',
    entries: [
      'An, J.Y., Cha, S., Moon, H., Ruggiero, J., Jang, H. Factors affecting job satisfaction of immigrant Korean nurses. Journal of Transcultural Nursing, 27(2), 126-135.',
      'Song, T.M., An, J.Y., Hayman, L.L., et al. Stress, depression, and lifestyle behaviors in Korean adults. Behavioral Medicine, 42(2), 72-81.',
      'Lee, N.J., An, J.Y., Song, T.M., et al. Psychometric evaluation of patient safety competency self-evaluation tool for nursing students. Journal of Nursing Education, 53(10), 550-562.',
      'Song, T.M., Song, J., An, J.Y., Hayman, L.L., Woo, J.M. Psychological and social factors affecting Internet searches on suicide in Korea. Yonsei Medical Journal, 55(1), 254-263.',
    ],
  },
];

/* ── Community engagement tab data ── */
const communityTabs = [
  {
    id: 'diversity',
    label: 'Cultural Diversity',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>
      </svg>
    ),
    description: 'Bridging communities through cross-cultural health research and programs. Our work with multicultural families, immigrant populations, and global health partnerships promotes understanding and equitable care for diverse communities.',
    highlights: ['Multicultural family health promotion', 'Immigrant health & acculturation research', 'Global health partnerships across Korea, U.S., and Southeast Asia'],
  },
  {
    id: 'youth',
    label: 'Youth Development',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/>
      </svg>
    ),
    description: 'Investing in the next generation through education, mentorship, and health literacy programs. We support young people in developing the knowledge and skills they need to thrive.',
    highlights: ['Youth depression & anxiety awareness programs', 'Digital health literacy for young people', 'Educational technology and game-based learning research'],
  },
  {
    id: 'minority',
    label: 'Minority Advocacy',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/>
      </svg>
    ),
    description: 'Championing the health and well-being of underrepresented communities. Through research, outreach, and direct support, we address disparities in healthcare access and outcomes.',
    highlights: ['Domestic violence awareness & support', 'LGBTQ+ community health initiatives', 'Mental health support for marginalized populations'],
  },
  {
    id: 'volunteering',
    label: 'Volunteering',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
      </svg>
    ),
    description: 'Mobilizing volunteers to make a tangible difference. Our volunteer programs connect passionate individuals with opportunities to serve and uplift their communities.',
    highlights: ['Community health screening events', 'Food and supply donation drives', 'Pro bono health counseling and support'],
  },
];

/* ── Main Page ── */
export default function Home() {
  const [activeTab, setActiveTab] = useState('diversity');
  const [pubExpanded, setPubExpanded] = useState(false);
  const visiblePubs = pubExpanded ? publications : publications.slice(0, 3);
  const activeCommunity = communityTabs.find((t) => t.id === activeTab);

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 20c-2 4-6 8-12 10 6 2 10 6 12 10 2-4 6-8 12-10-6-2-10-6-12-10z' fill='%23ffffff' fill-opacity='0.08'/%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-8 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-sage-400 animate-pulse" />
                <span className="text-sage-200 text-sm font-medium tracking-wide">Mount Laurel, New Jersey</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                Azwie<br />
                <span className="text-sage-300">Foundation</span>
              </h1>

              <p className="text-lg text-sage-200/90 max-w-lg mb-10 leading-relaxed">
                Advancing health equity, cultural understanding, and community well-being through interdisciplinary research, education, and compassionate action.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 bg-sage-400 hover:bg-sage-500 text-forest-900 font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-sage-400/20"
                >
                  Our Mission
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-7 py-3.5 rounded-full border border-white/20 transition-all duration-300"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right: Hero Carousel */}
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Carousel images={heroImages} interval={5000} />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
          <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7"/>
          </svg>
        </div>
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="section-label">About the Foundation</div>
            <div className="section-title">Advancing Global Health<br />Through Research &amp; Service</div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-16 items-start mt-12">
            {/* Left: Text + Focus Pills */}
            <ScrollReveal>
              <div className="space-y-5">
                <p className="text-[#5A5A52] leading-[1.85]">
                  The Azwie Foundation is dedicated to improving health outcomes through interdisciplinary research, education, and community engagement. Founded by <strong className="text-[#2A2A25]">Dr. Ji-Young An, PhD, MPH, BSN</strong>, the Foundation bridges academic expertise with real-world impact — particularly for immigrant communities, multicultural families, and underserved populations.
                </p>
                <p className="text-[#5A5A52] leading-[1.85]">
                  With deep roots in both Korean and American public health systems, the Foundation draws on decades of academic experience at institutions including New York University, Stanford University, Seoul National University, and Rutgers University, as well as global partnerships with organizations such as the WHO, KOICA, and Korea&apos;s National Institute of Health.
                </p>
                <p className="text-[#5A5A52] leading-[1.85]">
                  Clinical services will be provided after licensure. The Foundation is currently pursuing a Master&apos;s in Mental Health Counseling at the University of Pennsylvania (Summer 2026–).
                </p>

                <div className="flex flex-wrap gap-3 pt-4">
                  {[
                    'Immigrant & Multicultural Mental Health',
                    'Domestic Violence',
                    'LGBTQ+ Health',
                    'Youth Depression & Anxiety',
                    'Health Informatics',
                    'Digital Health Interventions',
                  ].map((area) => (
                    <span key={area} className="focus-pill">
                      <span className="dot" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Right: 2x2 Credential Cards */}
            <ScrollReveal delay={200}>
              <div className="grid grid-cols-2 gap-5">
                <div className="credential-card">
                  <div className="w-9 h-9 bg-forest-600 rounded-lg flex items-center justify-center mb-3 text-white text-base">
                    <span>🎓</span>
                  </div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8A8A80] font-semibold mb-1.5">Education</h4>
                  <p className="text-[0.95rem] text-[#2A2A25] font-medium leading-relaxed">
                    PhD — NYU<br />MPH — Seoul National<br />MS — UPenn<br />BSN — Korea University
                  </p>
                </div>
                <div className="credential-card">
                  <div className="w-9 h-9 bg-forest-600 rounded-lg flex items-center justify-center mb-3 text-white text-base">
                    <span>📚</span>
                  </div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8A8A80] font-semibold mb-1.5">Publications</h4>
                  <p className="text-[0.95rem] text-[#2A2A25] font-medium leading-relaxed">
                    40+ peer-reviewed articles in international journals
                  </p>
                </div>
                <div className="credential-card">
                  <div className="w-9 h-9 bg-forest-600 rounded-lg flex items-center justify-center mb-3 text-white text-base">
                    <span>🌍</span>
                  </div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8A8A80] font-semibold mb-1.5">Global Reach</h4>
                  <p className="text-[0.95rem] text-[#2A2A25] font-medium leading-relaxed">
                    WHO, KOICA, KNIH, KDCA, KIHASA
                  </p>
                </div>
                <div className="credential-card">
                  <div className="w-9 h-9 bg-forest-600 rounded-lg flex items-center justify-center mb-3 text-white text-base">
                    <span>🏛</span>
                  </div>
                  <h4 className="text-xs uppercase tracking-wider text-[#8A8A80] font-semibold mb-1.5">Academic Posts</h4>
                  <p className="text-[0.95rem] text-[#2A2A25] font-medium leading-relaxed">
                    NYU, Stanford, Rutgers, Seoul National, UH
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════ ACADEMIC ACTIVITIES ═══════════ */}
      <section id="academic" className="py-24 lg:py-32 bg-cream-50">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16">
              <div className="section-label">Academic Activities</div>
              <div className="section-title">Peer-Reviewed Research<br />& Academic Appointments</div>
              <p className="section-desc">
                Dr. An has held faculty and research positions at leading universities across the United States and South Korea, and has contributed to global health initiatives through international organizations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Publications */}
            <ScrollReveal className="lg:col-span-2">
              <h3 className="font-display text-2xl text-forest-800 mb-6">Selected Publications</h3>
              <div className="space-y-4">
                {visiblePubs.map((group) => (
                  <div key={group.year}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center justify-center bg-forest-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                        {group.year}
                      </span>
                      <div className="h-px flex-1 bg-sage-200" />
                    </div>
                    <div className="space-y-2 ml-1">
                      {group.entries.map((entry, i) => (
                        <div key={i} className="pub-card">
                          <p className="text-sm text-bark-700 leading-relaxed">{entry}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {publications.length > 3 && (
                <button
                  onClick={() => setPubExpanded(!pubExpanded)}
                  className="mt-6 inline-flex items-center gap-2 text-forest-600 hover:text-forest-700 font-medium transition-colors"
                >
                  {pubExpanded ? 'Show Less' : `View All Publications (${publications.reduce((a, g) => a + g.entries.length, 0)}+)`}
                  <svg className={`w-4 h-4 transition-transform ${pubExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
              )}
            </ScrollReveal>

            {/* Sidebar: Grants, Awards, Carousel */}
            <ScrollReveal delay={200} className="space-y-8">
              <Carousel images={academicImages} interval={4500} />

              <div className="bg-cream-100 rounded-2xl p-6 border border-cream-300/50">
                <h4 className="font-display text-xl text-forest-800 mb-4">Research Grants</h4>
                <div className="space-y-3">
                  {[
                    { title: 'Big Data to Knowledge Discovery', org: 'Rutgers University', period: '2018-2019' },
                    { title: 'Health Promotion for Multicultural Families', org: 'National Medical Center, Korea', period: '2013' },
                    { title: 'Korean Nurses Migration Study', org: 'Rutgers College of Nursing', period: '2019' },
                    { title: 'ubiquitous Healthcare Design', org: 'National Research Foundation of Korea', period: '2012-2022' },
                  ].map((grant) => (
                    <div key={grant.title} className="border-l-2 border-sage-300 pl-3 py-1">
                      <p className="text-sm font-semibold text-forest-800">{grant.title}</p>
                      <p className="text-xs text-sage-600">{grant.org} · {grant.period}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-cream-100 rounded-2xl p-6 border border-cream-300/50">
                <h4 className="font-display text-xl text-forest-800 mb-4">Awards & Honors</h4>
                <div className="space-y-3">
                  {[
                    { title: 'Doctoral Valedictorian Award', org: 'NYU College of Nursing', year: '2006' },
                    { title: 'Best Paper Award', org: 'MITA2013, Bali', year: '2013' },
                    { title: 'Open & Affordable Textbooks Award', org: 'Rutgers University Libraries', year: '2018' },
                    { title: 'Global Event Co-Sponsorship Award', org: 'Rutgers University', year: '2018' },
                  ].map((award) => (
                    <div key={award.title} className="border-l-2 border-bark-300 pl-3 py-1">
                      <p className="text-sm font-semibold text-forest-800">{award.title}</p>
                      <p className="text-xs text-sage-600">{award.org} · {award.year}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Paper screenshot reference */}
              <div className="bg-forest-50 rounded-2xl p-6 border border-forest-100">
                <h4 className="font-display text-lg text-forest-800 mb-3">Foundation-Affiliated Publications</h4>
                <p className="text-sm text-bark-600 leading-relaxed">
                  The Azwie Foundation is listed as an institutional affiliation in several peer-reviewed publications,
                  reflecting our commitment to supporting academic research.
                </p>
                <div className="mt-4 aspect-[4/3] img-placeholder rounded-lg flex items-center justify-center">
                  <span className="text-white/80 text-xs text-center px-4">Paper first page showing<br/>Azwie Foundation affiliation</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════ COMMUNITY ENGAGEMENT ═══════════ */}
      <section id="community" className="py-24 lg:py-32 texture-overlay bg-cream-50">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16">
              <div className="section-label">Community Engagement</div>
              <div className="section-title">Connecting Research<br />With Real-World Impact</div>
              <p className="section-desc">
                From cultural exchange to youth mentorship, the Azwie Foundation connects research with real-world impact across communities.
              </p>
            </div>
          </ScrollReveal>

          {/* Tabs */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {communityTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-forest-600 text-white shadow-md shadow-forest-600/20'
                      : 'bg-white text-bark-600 hover:bg-sage-50 border border-sage-200'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Active tab content */}
          {activeCommunity && (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                <Carousel images={communityImages[activeTab]} interval={4000} />
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <div className="space-y-6">
                  <h3 className="font-display text-3xl text-forest-800">{activeCommunity.label}</h3>
                  <p className="text-bark-700 leading-relaxed text-lg">{activeCommunity.description}</p>

                  <div className="space-y-3">
                    {activeCommunity.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-sage-100 flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3.5 h-3.5 text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                          </svg>
                        </div>
                        <span className="text-bark-700">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════ MEDIA EXPOSÉS ═══════════ */}
      <section id="media" className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16">
              <div className="section-label">Media Exposés</div>
              <div className="section-title">Coverage &amp; Features</div>
              <p className="section-desc">
                Coverage and features highlighting the Azwie Foundation&apos;s work and impact.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <Carousel images={mediaImages} interval={5000} className="max-w-4xl mx-auto" />
          </ScrollReveal>

          {/* Placeholder cards for media items */}
          <ScrollReveal delay={200}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
              {[
                { title: 'Media Feature 1', type: 'News Article', date: 'Coming Soon' },
                { title: 'Media Feature 2', type: 'Interview', date: 'Coming Soon' },
                { title: 'Media Feature 3', type: 'Press Coverage', date: 'Coming Soon' },
              ].map((item, i) => (
                <div key={i} className="bg-cream-50 rounded-xl p-6 border border-sage-100 hover:shadow-md transition-shadow">
                  <div className="aspect-video img-placeholder rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-white/70 text-xs">{item.type}</span>
                  </div>
                  <span className="text-xs text-sage-500 font-medium uppercase tracking-wide">{item.type}</span>
                  <h4 className="font-display text-lg text-forest-800 mt-1">{item.title}</h4>
                  <p className="text-sm text-bark-500 mt-1">{item.date}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════ CONTACT & FOOTER ═══════════ */}
      <section id="contact" className="py-24 lg:py-32 bg-forest-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 20c-2 4-6 8-12 10 6 2 10 6 12 10 2-4 6-8 12-10-6-2-10-6-12-10z' fill='%23ffffff' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">Get in Touch</h2>
              <div className="flex items-center justify-center gap-4 py-4">
                <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-sage-400/40" />
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-sage-400" fill="currentColor">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.71c.84.36 1.74.56 2.67.56C13.45 19.85 17 16.3 17 12V8zm-5 9.85c-.74 0-1.45-.14-2.11-.41L12 12.18l2.11 5.26c-.66.27-1.37.41-2.11.41z"/>
                </svg>
                <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-sage-400/40" />
              </div>
              <p className="text-sage-300 max-w-xl mx-auto">
                Interested in partnering, volunteering, or learning more about our work? We&apos;d love to hear from you.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="max-w-2xl mx-auto">
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center">
                  <svg className="w-8 h-8 text-sage-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                  </svg>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <a href="mailto:Azwie.Foundation@gmail.com" className="text-sage-300 hover:text-sage-200 transition-colors text-sm">
                    Azwie.Foundation@gmail.com
                  </a>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center">
                  <svg className="w-8 h-8 text-sage-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                  </svg>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-sage-300 text-sm">Mount Laurel, New Jersey, USA</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-16 pt-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-forest-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-cream-100" fill="currentColor">
                  <path d="M12 2C8 2 6 6 6 10c0 2 .5 3.5 1.5 5C9 17 12 22 12 22s3-5 4.5-7c1-1.5 1.5-3 1.5-5 0-4-2-8-6-8z"/>
                </svg>
              </div>
              <span className="font-display text-sm text-sage-300">Azwie Foundation</span>
            </div>
            <p className="text-sage-500 text-xs">
              &copy; {new Date().getFullYear()} Azwie Foundation. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
