import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" />
            UK Registered Company
          </div>
          <h1>AI-Powered Automation for Operations</h1>
          <p>
            MinkLoom builds intelligent software that automates how families and
            businesses coordinate people, tasks, and operations — through the
            channels they already use.
          </p>
          <div className="hero-actions">
            <a
              href="https://homeops-three.vercel.app/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Get Started with MinkOps &rarr;
            </a>
            <a href="#about" className="btn btn-outline">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="container">
          <FadeIn>
            <div className="section-label">About MinkLoom</div>
            <div className="section-title">
              Technology that works where you do
            </div>
            <p className="section-text">
              MinkLoom Ltd is a UK-registered technology company specialising in
              AI, automation, consulting, and software-as-a-service. We design,
              build, and operate AI-powered products that automate operational
              workflows — delivered through everyday communication channels
              rather than complex dashboards.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="about-grid">
              <div className="about-card">
                <div className="about-card-icon">&#9889;</div>
                <h3>SaaS Products</h3>
                <p>
                  We build subscription-based software products that use
                  artificial intelligence to solve real-world coordination and
                  operations problems at scale.
                </p>
              </div>
              <div className="about-card">
                <div className="about-card-icon">&#129302;</div>
                <h3>AI &amp; Automation</h3>
                <p>
                  Our products leverage modern AI capabilities including natural
                  language processing, voice recognition in 59 languages, and
                  intelligent task routing.
                </p>
              </div>
              <div className="about-card">
                <div className="about-card-icon">&#128172;</div>
                <h3>Channel-Native</h3>
                <p>
                  Solutions are delivered through WhatsApp and other everyday
                  platforms — no new apps to install, no dashboards to learn.
                  Technology that meets people where they are.
                </p>
              </div>
              <div className="about-card">
                <div className="about-card-icon">&#127760;</div>
                <h3>Global Reach</h3>
                <p>
                  Our products serve consumers and businesses worldwide,
                  particularly those managing multilingual teams where AI-driven
                  communication removes barriers.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PRODUCT */}
      <section className="product" id="product">
        <div className="container">
          <FadeIn>
            <div className="section-label">Our Product</div>
            <div className="section-title">MinkOps</div>
            <p className="section-text">
              A WhatsApp-based AI operations management platform. Coordinate
              people, assign tasks, and manage operations through intelligent
              conversations.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="product-cards">
              <div className="product-card">
                <span className="product-card-tag tag-home">For Families</span>
                <h3>HomeOps</h3>
                <p>
                  Household operations management. Coordinate staff and family
                  members through WhatsApp with AI-powered intelligence.
                </p>
                <ul>
                  <li>AI task assignment &amp; tracking</li>
                  <li>Smart reminders &amp; follow-ups</li>
                  <li>Voice note processing in 59 languages</li>
                  <li>Staff coordination &amp; scheduling</li>
                </ul>
              </div>
              <div className="product-card">
                <span className="product-card-tag tag-biz">For Business</span>
                <h3>BizOps</h3>
                <p>
                  Business operations management. Small and medium businesses
                  coordinate employees and operations through the same powerful
                  platform.
                </p>
                <ul>
                  <li>Employee task management</li>
                  <li>Operational workflow automation</li>
                  <li>Multi-team coordination</li>
                  <li>Performance tracking &amp; reporting</li>
                </ul>
              </div>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="pricing-note">
              <p>
                Monthly subscriptions from{" "}
                <strong>$49 to $179/month</strong> depending on team size and
                usage. Payments processed securely through Stripe.
              </p>
              <a
                href="https://homeops-three.vercel.app/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                Sign Up &rarr;
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* TECH */}
      <section className="tech" id="tech">
        <div className="container">
          <FadeIn>
            <div className="section-label">Infrastructure</div>
            <div className="section-title">Built on trusted technology</div>
            <p className="section-text">
              Our products are built on modern, enterprise-grade cloud
              infrastructure from industry-leading providers.
            </p>
            <div className="tech-logos">
              <span className="tech-chip">Twilio</span>
              <span className="tech-chip">OpenAI</span>
              <span className="tech-chip">Supabase</span>
              <span className="tech-chip">Vercel</span>
              <span className="tech-chip">n8n</span>
              <span className="tech-chip">Stripe</span>
              <span className="tech-chip">WhatsApp Business API</span>
            </div>
            <div className="compliance-row">
              <span className="compliance-badge">
                &#10003; GDPR-Aligned Data Handling
              </span>
              <span className="compliance-badge">
                &#10003; WhatsApp Business API Compliant
              </span>
              <span className="compliance-badge">
                &#10003; Published Terms &amp; Privacy Policy
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="founder" id="founder">
        <div className="container">
          <FadeIn>
            <div className="section-label">Leadership</div>
            <div className="section-title">Meet the Founder</div>
            <div className="founder-card">
              <div className="founder-avatar">MA</div>
              <div className="founder-info">
                <h3>Mir Haider Ali Bijarani</h3>
                <div className="title">Founder &amp; CEO</div>
                <p>
                  Entrepreneur and technologist with expertise in AI automation,
                  operations management, and agricultural technology. Building
                  MinkLoom to make intelligent automation accessible to families
                  and businesses worldwide.
                </p>
                <div className="founder-links">
                  <a
                    href="https://www.linkedin.com/in/mirhaideralibijarani/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href="https://x.com/haiderbijarani"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    X (Twitter)
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* COMPANY DETAILS */}
      <section className="company" id="company">
        <div className="container">
          <FadeIn>
            <div className="section-label">Company Information</div>
            <div className="section-title">
              Registered in the United Kingdom
            </div>
            <p className="section-text">
              MinkLoom Ltd is incorporated in England and Wales, fully registered
              with Companies House.
            </p>
            <div className="company-details">
              <div className="detail-item">
                <label>Company Number</label>
                <p className="mono">17059830</p>
              </div>
              <div className="detail-item">
                <label>Company Name</label>
                <p>MinkLoom Ltd</p>
              </div>
              <div className="detail-item">
                <label>Jurisdiction</label>
                <p>England &amp; Wales</p>
              </div>
              <div className="detail-item detail-item-wide">
                <label>Registered Office Address</label>
                <p>
                  167-169 Great Portland Street, 5th Floor
                  <br />
                  London, W1W 5PF
                  <br />
                  United Kingdom
                </p>
              </div>
              <div className="detail-item">
                <label>Company Type</label>
                <p>Private Limited Company</p>
              </div>
            </div>
            <a
              href="https://find-and-update.company-information.service.gov.uk/company/17059830"
              target="_blank"
              rel="noopener noreferrer"
              className="companies-house-link"
            >
              Verify on Companies House &rarr;
            </a>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="container">
          <FadeIn>
            <div className="section-label">Get in Touch</div>
            <div className="section-title">Contact Us</div>
            <p className="section-text">
              Have questions about MinkLoom or our products? We&apos;d love to
              hear from you.
            </p>
            <div className="contact-row">
              <a href="mailto:minkloomltd@gmail.com" className="contact-chip">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4L12 13 2 4" />
                </svg>
                minkloomltd@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/mirhaideralibijarani/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://x.com/haiderbijarani"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-chip"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                X (Twitter)
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
