import { Link } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="ml-1 inline-block text-xs"
    >
      {children || <FaExternalLinkAlt />}
    </a>
  );
}

function Role({ title, company, companyUrl, dates, children }) {
  return (
    <section className="role">
      <h2>
        {title} @ {company}
        {companyUrl && <ExtLink href={companyUrl} />}
        <span className="subtext">{dates}</span>
      </h2>
      {children}
    </section>
  );
}

export default function Projects() {
  return (
    <>
      <h1>Professional Experience</h1>

      <p>
        Fifteen-plus years of building for the web, from jQuery to React, with
        a detour through iOS. The short version is{" "}
        <a href="/zachary_nicoll_resume.pdf">my résumé</a>; the deeper dives
        are in my <Link to="/case-studies">case studies</Link>.
      </p>

      <Role
        title="Software Engineering Fellow (AI Evaluation)"
        company="Handshake AI"
        dates="Jun 2026 - Present · Contract, on-demand"
      >
        <ul className="list-inside list-disc">
          <li>
            Evaluate and rank LLM responses to programming questions across
            many languages, comparing candidate answers head-to-head.
          </li>
          <li>
            Score responses against a strict multi-criteria rubric covering
            technical correctness, code quality, tone matching, and warmth.
          </li>
          <li>
            Catch subtle bugs, incorrect explanations, and quality gaps in
            model-generated code, drawing on 15 years of production experience.
          </li>
        </ul>
      </Role>

      <Role
        title="Senior Front End Software Engineer"
        company="AgencyKPI"
        dates="Mar 2022 - Jan 2026"
      >
        <ul className="list-inside list-disc">
          <li>
            Frontend lead for a three-person team: set our development
            processes and component standards, and guided two engineers
            through code review.
          </li>
          <li>
            Led frontend architecture for React apps serving a few hundred
            agencies in ~10 insurance agency networks, including configurable
            dashboards, reporting, and admin workflows.
          </li>
          <li>
            Built a shared React component library from scratch, used across
            five production apps; a fix or feature made once shipped
            everywhere, and the UI stayed consistent across products.
          </li>
          <li>
            Owned enterprise user and group permissions from requirements
            through rollout, and regularly broke large, ambiguous initiatives
            into scoped deliverables with product and backend partners.
          </li>
          <li>
            Shipped safely: ran the full LaunchDarkly flag lifecycle to
            decouple deploys from releases, handled async states with React
            Query, and diagnosed production issues with Sentry.
          </li>
          <li>
            Used Cursor agents to implement, debug, and refactor, reviewing
            every generated change before merge.
          </li>
        </ul>
        <p>
          <strong>Tech:</strong> React, JavaScript, TypeScript, Tailwind CSS,
          Storybook, React Query, LaunchDarkly, Sentry, Cursor
        </p>
        <p>
          <Link to="/case-studies">
            Read the component library, permissions, and sidebar case studies
          </Link>
        </p>
      </Role>

      <Role
        title="User Experience Developer"
        company="DockYard"
        companyUrl="https://dockyard.com/"
        dates="Jun 2021 - Mar 2022"
      >
        <ul className="list-inside list-disc">
          <li>
            Built responsive React interfaces for client products and
            contributed Ruby on Rails work across the frontend and API
            boundary.
          </li>
          <li>
            Improved accessibility with semantic HTML, keyboard navigation,
            focus management, and ARIA.
          </li>
        </ul>
        <p>
          <strong>Tech:</strong> React, JavaScript, Ruby on Rails, CSS, Sass
        </p>
      </Role>

      <Role
        title="Senior Software Developer"
        company="Intelity"
        companyUrl="https://intelity.com/"
        dates="Jan 2012 - Jun 2021 · Promoted from Front End Developer → Senior Front End Developer"
      >
        <ul className="list-inside list-disc">
          <li>
            Built white-labeled, guest-facing web experiences deployed across
            500+ hotels worldwide, with full localization, right-to-left
            support, and per-brand theming.
          </li>
          <li>
            Led development of large Ember.js apps for hospitality operations,
            including real-time messaging, device management, and
            administration.
          </li>
          <li>
            Took an early internal Rails tool for client data and grew it into
            a mission-critical system for daily operations; owned its design,
            development, and maintenance.
          </li>
          <li>
            Built a custom CMS, then extended it into a web counterpart to the
            native iOS app with shared data and workflows; built in-room dining
            ordering for web and mobile.
          </li>
          <li>
            Moved into mobile to lead the iOS team: primary contributor to the
            flagship Objective-C/Swift app, from features and maintenance to
            App Store submissions.
          </li>
        </ul>
        <p>
          <strong>Tech:</strong> Ember.js, JavaScript, Ruby on Rails, Sass,
          Objective-C, Swift, jQuery, SQL
        </p>
        <p>
          <Link to="/case-studies">Read the white-label hotel apps case study</Link>
        </p>
      </Role>

      <Role
        title="Front End Web Developer"
        company="Mapleton Hill Media"
        companyUrl="https://www.mapletonhill.net/"
        dates="Jun 2011 - Jan 2012"
      >
        <ul className="list-inside list-disc">
          <li>
            Built responsive ecommerce sites for REI, Royal Robbins, and ISIS
            for Women from visual specs for desktop and mobile.
          </li>
        </ul>
        <p>
          <strong>Tech:</strong> HTML, CSS, JavaScript, jQuery
        </p>
      </Role>
    </>
  );
}
