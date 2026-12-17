
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useParams, useLocation } from 'react-router-dom'
import './App.css'


const trades = [
  {
    name: 'Electronics Mechanic',
    slug: 'electronics-mechanic',
    image: '/images/trades/EM lab.jpeg',
    icon: '🔌',
    description:
      'Electronics Mechanic is a technical training course covering electronic components, circuits, measuring instruments, testing, troubleshooting and maintenance of electronic equipment.',
    practicalTraining: [
      'Identification of electronic components',
      'Electronic circuit assembly and testing',
      'Use of electronic measuring instruments',
      'Basic troubleshooting and repair techniques',
      'Workshop safety and maintenance practices',
    ],
    skills: [
      'Electronic component identification',
      'Circuit testing and troubleshooting',
      'Use of measuring instruments',
      'Electronic equipment maintenance',
      'Reading electronic circuit diagrams',
    ],
    careerOpportunities: [
      'Electronics Technician',
      'Service Technician',
      'Maintenance Technician',
      'Electronics Assembly Technician',
    ],
  },
  {
    name: 'Draughtsman Mechanical',
    slug: 'draughtsman-mechanical',
    image: '/images/trades/dmm.jpeg',
    icon: '📐',
    description:
      'Draughtsman Mechanical is a technical training course covering engineering drawing, mechanical drafting, technical documentation and the preparation of engineering drawings.',
    practicalTraining: [
      'Engineering drawing fundamentals',
      'Geometrical construction and projections',
      'Machine component drawings',
      'Reading and interpreting engineering drawings',
      'Computer-aided drafting fundamentals',
    ],
    skills: [
      'Mechanical engineering drawing',
      'Technical drawing interpretation',
      'Dimensioning and tolerances',
      'Drafting and documentation',
      'Computer-aided design fundamentals',
    ],
    careerOpportunities: [
      'Mechanical Draughtsman',
      'CAD Operator',
      'Drafting Assistant',
      'Technical Drawing Assistant',
    ],
  },
  {
    name: 'Fitter',
    slug: 'fitter',
    image: '/images/trades/fitter.jpeg',
    icon: '⚙️',
    description:
      'Fitter is a technical training course covering mechanical fitting, measurement, marking, cutting, drilling, assembly and workshop practices.',
    practicalTraining: [
      'Marking and measuring of engineering components',
      'Filing, cutting, drilling and fitting operations',
      'Use of precision measuring instruments',
      'Assembly and dismantling of mechanical components',
      'Workshop safety and maintenance practices',
    ],
    skills: [
      'Mechanical fitting operations',
      'Precision measurement',
      'Marking and cutting operations',
      'Drilling and assembly techniques',
      'Reading engineering drawings',
    ],
    careerOpportunities: [
      'Fitter',
      'Assembly Technician',
      'Maintenance Technician',
      'Mechanical Workshop Technician',
    ],
  },
]

const facilities = [
  { icon: '🛠️', name: 'Workshop', description: 'Practical technical training and workshop activities.' },
  { icon: '🤝', name: 'Placement Assistance', description: 'Guidance and support for employment opportunities.' },
  { icon: '🏭', name: 'Industrial Visits', description: 'Exposure to industrial environments and workplace practices.' },
  { icon: '💻', name: 'Computer Lab', description: 'Computer-based learning and technical education.' },
  { icon: '📚', name: 'Library', description: 'Learning resources and reference materials.' },
  { icon: '🏫', name: 'Classrooms', description: 'Classroom learning and technical instruction.' },
  { icon: '🎥', name: 'Audio-Video Classes', description: 'Supporting learning through audio-visual teaching.' },
]

function Header() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <img
          src="/acharya-logo.png"
          alt="Acharya ITI Logo"
          className="brand-logo"
        />
        <div>
          <h2>ACHARYA ITI</h2>
          <span>PEENYA, BANGALORE</span>
        </div>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <a href="/#about">About Us</a>
        <a href="/#trades">Our Trades</a>
        <a href="/#facilities">Facilities</a>
        <a href="/#gallery">Gallery</a>
        <a href="/#admissions">Admissions</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  )
}
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}
function TradePage() {
  const { tradeSlug } = useParams()
  const trade = trades.find((item) => item.slug === tradeSlug)

  if (!trade) {
    return (
      <main className="section">
        <h2>Trade not found</h2>
        <Link to="/">Return to Home</Link>
      </main>
    )
  }

  return (
    <main>
      
      <section className="section trade-detail">
        <div className="section-heading">
          <span className="section-label">ABOUT THE TRADE</span>
          <h2>{trade.name}</h2>
          <p>{trade.description}</p>
        </div>

        <div className="course-info-grid">
          <div className="course-info-card">
            <span>🎓</span>
            <h3>Affiliation</h3>
            <p>NCVT</p>
          </div>

          <div className="course-info-card">
            <span>🏫</span>
            <h3>Training</h3>
            <p>Technical and Practical Training</p>
          </div>

          <div className="course-info-card">
            <span>💼</span>
            <h3>Career</h3>
            <p>Skill Development and Employment Opportunities</p>
          </div>
        </div>

        <div className="trade-content-block">
          <h2>Practical Training</h2>
          <div className="skill-grid">
            {trade.practicalTraining.map((item) => (
              <div className="skill-card" key={item}>
                <span>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="trade-content-block">
          <h2>Skills and Learning Areas</h2>
          <div className="skill-grid">
            {trade.skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <span>✓</span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        <div className="trade-content-block">
          <h2>Career Opportunities</h2>
          <div className="career-grid">
            {trade.careerOpportunities.map((career) => (
              <div className="career-card" key={career}>
                <span>➜</span>
                {career}
              </div>
            ))}
          </div>
        </div>

        <div className="trade-enquiry">
          <h2>Interested in {trade.name}?</h2>
          <p>
            Contact Acharya ITI, Peenya for admission information
            and course enquiries.
          </p>
          <Link to="/#admissions" className="primary-button">
            ADMISSION ENQUIRY
          </Link>
        </div>
      </section>
    </main>
  )
}

function HomePage() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO ACHARYA ITI</span>
            <h1>BUILD YOUR FUTURE<br />WITH SKILLS</h1>
            <p>
              Empowering students through technical education,
              practical training and skill development.
            </p>
            <a className="primary-button" href="#trades">
              EXPLORE OUR TRADES →
            </a>
          </div>
        </div>
      </section>

      <section className="intro section" id="about">
        <span className="section-label">ABOUT OUR INSTITUTE</span>
        <h2>Welcome to Acharya ITI, Peenya</h2>
        <p>
          Established in 1980 and managed by Kamal Krishna Educational
          Society, Acharya Industrial Training Institute, Peenya is
          affiliated to NCVT. The institute is committed to providing
          technical education, practical training and skill development
          to prepare students for industrial opportunities.
        </p>

        <div className="trade-content-block">
          <h2>Our Mission</h2>
          <p>
            To deliver quality, industry-oriented vocational education
            through practical training, technical knowledge and skill
            development, preparing students for successful careers
            and lifelong learning.
          </p>
        </div>

        <div className="trade-content-block">
          <h2>Our Vision</h2>
          <p>
            To become a leading center of vocational excellence,
            developing competent, disciplined and innovative
            professionals who contribute to industrial advancement
            and society.
          </p>
        </div>
      </section>

      <section className="trades-section section" id="trades">
        <div className="section-heading">
          <span className="section-label">TECHNICAL EDUCATION</span>
          <h2>Explore Our Trades</h2>
          <p>Choose a trade and explore its learning opportunities.</p>
        </div>

        <div className="trade-grid">
  {trades.map((trade) => (
    <article className="trade-card" key={trade.slug}>
      <Link to={`/trades/${trade.slug}`}>
        <img src={trade.image} alt={trade.name} />
        <div className="trade-content">
                  <span className="trade-icon">{trade.icon}</span>
                  <h3>{trade.name}</h3>
                  <p>{trade.description}</p>
                  <span className="trade-link">VIEW TRADE DETAILS →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="facilities-section section" id="facilities">
        <div className="section-heading">
          <span className="section-label">LEARNING ENVIRONMENT</span>
          <h2>Our Facilities</h2>
          <p>
            Facilities that support technical education, practical
            learning and the overall development of students.
          </p>
        </div>

        <div className="facility-grid">
          {facilities.map((facility) => (
            <div key={facility.name}>
              <span>{facility.icon}</span>
              <h3>{facility.name}</h3>
              <p>{facility.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery-section section" id="gallery">
  <div className="section-heading">
    <span className="section-label">CAMPUS LIFE</span>
    <h2>Life at Acharya ITI</h2>
    <p>
      Explore workshop training, classroom activities,
      industrial visits and institute events.
    </p>
  </div>

  {[
    {
      name: 'Workshop',
      description: 'Practical training and workshop activities.',
      images: [
        '/images/workshop/workshop.jpeg',
        '/images/workshop/ws1.jpeg',
        '/images/workshop/ws2.jpeg',
        '/images/workshop/ws3.jpeg',
        '/images/workshop/ws4.jpeg',
      ],
    },
    {
      name: 'Industrial Visits',
      description: 'Industrial exposure and learning experiences.',
      images: [
        '/images/industrial-visits/ind1.jpg',
        '/images/industrial-visits/ind2.jpg',
        '/images/industrial-visits/ind3.jpg',
        '/images/industrial-visits/ind4.jpg',
        '/images/industrial-visits/ind5.jpg',
        '/images/industrial-visits/ind6.jpg',
      ],
    },
    {
      name: 'Placement Activities',
      description: 'Career guidance and placement activities.',
      images: [
        '/images/placement/place1.jpg',
        '/images/placement/place2.jpg',
        '/images/placement/place3.jpg',
        '/images/placement/place4.jpg',
        '/images/placement/place5.jpg',
        '/images/placement/place6.jpg',
        '/images/placement/place7.jpg',
      ],
    },
    {
      name: 'Convocation and Events',
      description: 'Achievements and memorable institute events.',
      images: [
        '/images/convocation/con1.jpg',
        '/images/convocation/con2.jpg',
      ],
    },
  ].map((category) => (
    <div className="gallery-category-card" key={category.name}>
      <h3>{category.name}</h3>
      <p>{category.description}</p>

      <div className="gallery-photo-grid">
        {category.images.map((image) => (
          <img
            src={image}
            alt={category.name}
            key={image}
          />
        ))}
      </div>
    </div>
  ))}
</section>

      <section className="admission-section" id="admissions">
        <h2>Admissions Enquiry</h2>
        <p>
          Take the first step towards a technical career with Acharya
          Industrial Training Institute, Peenya. Contact us for details
          about available trades, eligibility and admission procedures.
        </p>
        <a href="#contact" className="primary-button">
          CONTACT FOR ADMISSION →
        </a>
      </section>

      <section className="contact-section section" id="contact">
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Contact Us</h2>
          <p>
            For admissions and course enquiries, please contact
            Acharya Industrial Training Institute, Peenya.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>📍 Institute Address</h3>
            <p>
              Acharya Industrial Training Institute<br />
              No. 15, 1st Cross, 1st Phase,<br />
              Peenya Industrial Area,<br />
              Bangalore - 560058.
            </p>
          </div>

          <div className="contact-card">
            <h3>📞 Phone</h3>
            <p>
              <a href="tel:9886496165">9886496165</a>
            </p>
          </div>

          <div className="contact-card">
            <h3>✉️ Email</h3>
            <p>
              <a href="mailto:aitipny@gmail.com">
                aitipny@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <h2>Acharya Industrial Training Institute</h2>
        <p className="footer-location">Peenya, Bangalore</p>

        <p>
          No. 15, 1st Cross, 1st Phase, Peenya Industrial Area,
          <br />
          Bangalore - 560058.
        </p>

        <div className="footer-contact">
          <a href="tel:9886496165">Phone: 9886496165</a>
          <a href="mailto:aitipny@gmail.com">
            Email: aitipny@gmail.com
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Acharya Industrial Training Institute,
        Peenya. All Rights Reserved.
      </div>
    </footer>
  )
}

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <BrowserRouter>
    <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trades/:tradeSlug" element={<TradePage />} />
        <Route
          path="*"
          element={
            <main className="section">
              <h2>Page not found</h2>
              <Link to="/">Return Home</Link>
            </main>
          }
        />
      </Routes>
      <Footer />

      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </BrowserRouter>
  )
}

export default App
