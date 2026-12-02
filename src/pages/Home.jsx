import { Link } from "react-router-dom";
import SiteFrame from "../components/marketing/SiteFrame";
import architecturePlaceholder from "../assets/architecture-placeholder.svg";

export const route = {
  path: "/",
  layout: "public",
  access: "public"
};

export const nav = {
  label: "Home"
};

const services = [
  "Residential construction",
  "Commercial construction",
  "Home additions and extensions",
  "Renovation and remodeling",
  "Repairs and maintenance",
  "Construction planning and project management"
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Begin with the people, priorities and practical needs behind the project."
  },
  {
    number: "02",
    title: "Plan",
    description: "Bring requirements, design decisions and project scope into focus."
  },
  {
    number: "03",
    title: "Build",
    description: "Coordinate the work with attention to detail and clear communication."
  },
  {
    number: "04",
    title: "Review",
    description: "Check the completed work and prepare for a considered handover."
  }
];

export default function Home() {
  return (
    <SiteFrame>
      <main id="main-content">
        <section className="ab-hero" aria-labelledby="home-title">
          <img
            className="ab-hero__art"
            src={architecturePlaceholder}
            alt=""
            aria-hidden="true"
            width="1800"
            height="1200"
            fetchPriority="high"
          />
          <div className="ab-hero__content">
            <span className="ab-eyebrow ab-hero__eyebrow">
              Construction · Planning · Craft
            </span>
            <h1 id="home-title">
              Built around what matters.
            </h1>
            <p className="ab-hero__summary">
              Thoughtful construction begins with understanding how a space
              should work, feel and serve the people who use it.
            </p>
            <div className="ab-hero__actions">
              <Link className="ab-button" to="/#contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
              <Link className="ab-text-link" to="/#services">
                Explore our services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <span className="ab-hero__index">APEXBUILD · 01 / 01</span>
        </section>

        <section className="ab-section" id="about" aria-labelledby="about-title">
          <div className="ab-section__inner ab-intro">
            <div>
              <span className="ab-eyebrow">A considered approach</span>
              <h2 className="ab-intro__heading" id="about-title">
                Good spaces begin with good decisions.
              </h2>
            </div>
            <div className="ab-intro__copy">
              <p>
                A construction project is more than a set of drawings or
                materials. It is a series of decisions about how people live,
                work and move through a space.
              </p>
              <p>
                ApexBuild is presented here as a demonstration construction
                brand focused on clear planning, practical thinking and
                considered craftsmanship.
              </p>
            </div>
          </div>
        </section>

        <section
          className="ab-section ab-services"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="ab-section__inner">
            <div className="ab-section-heading">
              <div>
                <span className="ab-eyebrow">What we do</span>
                <h2 id="services-title">Spaces shaped around their purpose.</h2>
              </div>
              <p>
                From new builds to carefully planned improvements, explore
                the construction services represented in this concept website.
              </p>
            </div>
            <div className="ab-service-list">
              {services.map((service, index) => (
                <div className="ab-service-list__item" key={service}>
                  <span className="ab-service-list__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="ab-section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="ab-section__inner">
            <div className="ab-project-intro">
              <div>
                <span className="ab-eyebrow">Selected concepts</span>
                <h2 id="projects-title">
                  Design thinking, made visible.
                </h2>
              </div>
              <p>
                The portfolio will present original demonstration concepts
                with their own design narratives, imagery and material
                direction. They will not be represented as completed client
                projects.
              </p>
            </div>
            <div className="ab-concept-note">
              <strong>Portfolio note</strong>
              <span>
                All sample projects added to this training website will be
                clearly labelled as concept designs or demonstrations.
              </span>
            </div>
          </div>
        </section>

        <section
          className="ab-section ab-process"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="ab-section__inner">
            <div className="ab-section-heading">
              <div>
                <span className="ab-eyebrow">A clear sequence</span>
                <h2 id="process-title">A process built on understanding.</h2>
              </div>
              <p>
                A useful project process makes the next decision clearer,
                from the first conversation through to review.
              </p>
            </div>
            <div className="ab-process__steps">
              {processSteps.map((step) => (
                <article className="ab-process__step" key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="ab-section ab-contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="ab-section__inner ab-contact__inner">
            <div>
              <span className="ab-eyebrow">The next step</span>
              <h2 id="contact-title">Every project starts with a conversation.</h2>
            </div>
            <div>
              <p>
                Business contact details and a secure enquiry destination will
                be configured before this demonstration website is presented
                as a live business website.
              </p>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
