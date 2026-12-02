import { Link } from "react-router-dom";
import SiteFrame from "../components/marketing/SiteFrame";

export const route = {
  path: "/",
  layout: "public",
  access: "public"
};

export const nav = {
  label: "Home"
};

const services = [
  {
    number: "01",
    title: "Residential construction",
    description: "New homes shaped around the needs, routines and priorities of the people who live in them."
  },
  {
    number: "02",
    title: "Commercial construction",
    description: "Workplaces and business environments planned around the way people use them."
  },
  {
    number: "03",
    title: "Home additions and extensions",
    description: "Make room for changing needs while considering how new spaces connect to the existing home."
  },
  {
    number: "04",
    title: "Renovation and remodeling",
    description: "Reconsider layouts, finishes and function to give existing spaces a clearer purpose."
  },
  {
    number: "05",
    title: "Repairs and maintenance",
    description: "Practical work that helps keep buildings useful, cared for and ready for everyday use."
  },
  {
    number: "06",
    title: "Planning and project management",
    description: "Bring scope, decisions, sequencing and coordination into one considered project plan."
  }
];

const conceptProjects = [
  {
    number: "01",
    category: "Residential concept",
    title: "Courtyard House",
    description: "A study in quiet materials, natural light and a home that opens towards a sheltered outdoor space.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Contemporary residential architecture with warm natural materials",
    feature: true
  },
  {
    number: "02",
    category: "Commercial concept",
    title: "Workplace Renewal",
    description: "A considered workplace concept focused on flexible, welcoming shared areas.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Light-filled contemporary workspace with shared tables and natural finishes"
  },
  {
    number: "03",
    category: "Extension concept",
    title: "Garden Room",
    description: "An extension study exploring a closer connection between an existing home and its garden.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Warm, contemporary residential interior with natural textures"
  }
];

const processSteps = [
  {
    number: "01",
    title: "Listen",
    description: "Understand the people, place and priorities behind the project."
  },
  {
    number: "02",
    title: "Assess",
    description: "Consider the existing conditions, opportunities and practical constraints."
  },
  {
    number: "03",
    title: "Define",
    description: "Bring the brief, scope and important decisions into focus."
  },
  {
    number: "04",
    title: "Develop",
    description: "Work through design choices, materials and project details."
  },
  {
    number: "05",
    title: "Prepare",
    description: "Plan the sequence of work, coordination and next steps."
  },
  {
    number: "06",
    title: "Construct",
    description: "Carry out the agreed work with attention to detail and communication."
  },
  {
    number: "07",
    title: "Review",
    description: "Check the work and prepare for a clear, considered handover."
  }
];

const principles = [
  {
    number: "01",
    title: "Purpose before detail",
    description: "Start with how a space needs to work."
  },
  {
    number: "02",
    title: "Materials with meaning",
    description: "Make choices that support use, character and longevity."
  },
  {
    number: "03",
    title: "Clarity at every stage",
    description: "Keep the brief, decisions and next steps understandable."
  }
];

export default function Home() {
  return (
    <SiteFrame>
      <main id="main-content">
        <section className="ab-hero" aria-labelledby="home-title">
          <img
            className="ab-hero__image"
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=88"
            alt=""
            aria-hidden="true"
            width="2400"
            height="1600"
            fetchPriority="high"
          />
          <div className="ab-hero__shade" aria-hidden="true" />
          <div className="ab-hero__content">
            <span className="ab-eyebrow ab-hero__eyebrow">
              Construction, considered
            </span>
            <h1 id="home-title">
              Built with purpose.
              <em>Made for living.</em>
            </h1>
            <p className="ab-hero__summary">
              Spaces begin with people. A clear brief, thoughtful planning and
              careful decisions help shape places for the way we live and work.
            </p>
            <div className="ab-hero__actions">
              <Link className="ab-button" to="/#contact">
                Discuss a project
                <span aria-hidden="true">↗</span>
              </Link>
              <Link className="ab-text-link" to="/#services">
                Explore services
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="ab-hero__bottom">
            <span>Residential / Commercial / Improvements</span>
            <span>Concept website · Visual reference imagery</span>
          </div>
          <span className="ab-hero__side-note" aria-hidden="true">
            APEXBUILD — CONSTRUCTION
          </span>
        </section>

        <section
          className="ab-section ab-intro-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="ab-section__inner ab-intro">
            <figure className="ab-intro__visual">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                alt="Contemporary interior with natural light and understated materials"
                loading="lazy"
                width="1400"
                height="1700"
              />
              <figcaption>Space, material and light in balance</figcaption>
            </figure>
            <div className="ab-intro__content">
              <span className="ab-eyebrow">The thinking behind the build</span>
              <h2 id="about-title">
                A clearer path from first idea to finished space.
              </h2>
              <p>
                A construction project is a series of connected decisions:
                what a space needs to do, how it should feel and what is
                practical for the people who will use it.
              </p>
              <p>
                ApexBuild is presented as a construction brand concept for
                residential work, commercial spaces and considered improvements
                to existing buildings.
              </p>
              <div className="ab-principles">
                {principles.map((principle) => (
                  <div className="ab-principle" key={principle.number}>
                    <span>{principle.number}</span>
                    <div>
                      <h3>{principle.title}</h3>
                      <p>{principle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="ab-section ab-services"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="ab-section__inner">
            <div className="ab-section-heading ab-section-heading--services">
              <div>
                <span className="ab-eyebrow">What the work can include</span>
                <h2 id="services-title">The right work for the space you have.</h2>
              </div>
              <p>
                From a new build to a carefully planned improvement, the
                services below describe the scope represented by this
                construction website concept.
              </p>
            </div>
            <div className="ab-service-list">
              {services.map((service) => (
                <article className="ab-service-list__item" key={service.number}>
                  <span className="ab-service-list__number">
                    {service.number}
                  </span>
                  <div className="ab-service-list__body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="ab-service-list__arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="ab-section ab-projects"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="ab-section__inner">
            <div className="ab-section-heading ab-section-heading--projects">
              <div>
                <span className="ab-eyebrow">Ideas in context</span>
                <h2 id="projects-title">A look at what could be.</h2>
              </div>
              <p>
                These visual studies are included to show the intended design
                direction. They are demonstrations, not completed ApexBuild
                projects or client commissions.
              </p>
            </div>
            <div className="ab-project-grid">
              {conceptProjects.map((project) => (
                <article
                  className={"ab-project-card" + (project.feature ? " ab-project-card--feature" : "")}
                  key={project.number}
                >
                  <figure className="ab-project-card__image">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      width="1600"
                      height="1100"
                    />
                    <span className="ab-project-card__label">
                      Demonstration concept
                    </span>
                  </figure>
                  <div className="ab-project-card__content">
                    <div className="ab-project-card__meta">
                      <span>{project.category}</span>
                      <span>/{project.number}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="ab-projects__note">
              Reference imagery is used for visual direction only. No
              completed client work is represented here.
            </p>
          </div>
        </section>

        <section
          className="ab-section ab-process"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="ab-section__inner">
            <div className="ab-section-heading ab-section-heading--process">
              <div>
                <span className="ab-eyebrow">From brief to handover</span>
                <h2 id="process-title">A process with room for good decisions.</h2>
              </div>
              <p>
                Every project is different. A considered sequence helps make
                the work, decisions and next steps easier to understand.
              </p>
            </div>
            <div className="ab-process__steps">
              {processSteps.map((step) => (
                <article className="ab-process__step" key={step.number}>
                  <span className="ab-process__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="ab-contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="ab-contact__inner">
            <div className="ab-contact__heading">
              <span className="ab-eyebrow">Start with the brief</span>
              <h2 id="contact-title">Every good build starts with a conversation.</h2>
            </div>
            <div className="ab-contact__details">
              <p>
                Have a space in mind? Begin by defining what it needs to do,
                what matters most and what a successful result would look like.
              </p>
              <div className="ab-contact__notice">
                <span className="ab-contact__notice-mark" aria-hidden="true">
                  i
                </span>
                <p>
                  This is a demonstration website. Verified business contact
                  details and secure enquiry handling have not been connected,
                  so this page does not collect or send personal information.
                </p>
              </div>
              <Link className="ab-button ab-button--light" to="/#services">
                Review the services
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
