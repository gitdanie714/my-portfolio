import { useState } from "react";
import {
  bugCategories,
  caseStudies,
  samplePlaywrightTest,
  severities,
} from "../data/portfolio";

export function CaseStudyPage({ id }: { id: string }) {
  const study = caseStudies.find((item) => item.id === id);
  const [category, setCategory] = useState("All categories");
  const [severity, setSeverity] = useState("All severities");

  if (!study) {
    return (
      <main className="page-shell not-found">
        <p className="eyebrow">Not found</p>
        <h1 className="display-title">That case study isn’t here.</h1>
        <a className="text-link" href="/">
          Return to the portfolio
        </a>
      </main>
    );
  }

  const filteredReports = study.reports.filter(
    (report) =>
      (category === "All categories" || report.category === category) &&
      (severity === "All severities" || report.severity === severity),
  );

  return (
    <main
      className="page-shell case-page"
      id="case-content"
      tabIndex={-1}
    >
      <a className="skip-link" href="#case-content">
        Skip to content
      </a>
      <div className="case-back">
        <a className="text-link" href="/#quality-case-studies">
          ← All case studies
        </a>
      </div>
      <header className="case-header">
        <p className="eyebrow">Quality engineering / {study.name}</p>
        <h1 className="display-title">{study.title}</h1>
        <p className="case-intro">{study.overview}</p>
        <p className="sanitised-note">
          Details in this case study are sanitised. TODO: Review every entry
          before publishing to confirm it contains no confidential company,
          client, or user information.
        </p>
      </header>

      <section aria-labelledby="overview-heading" className="case-section">
        <h2 className="section-title" id="overview-heading">
          Overview &amp; scope
        </h2>
        <div className="case-grid">
          <div className="case-panel">
            <h3>Modules tested</h3>
            <ul className="plain-list">
              {study.modules.map((module) => (
                <li key={module}>{module}</li>
              ))}
            </ul>
          </div>
          <div className="case-panel">
            <h3>Role, scope &amp; tools</h3>
            <p>{study.scope}</p>
            <p className="tool-list">
              Postman · Jest · Supertest · Vitest · Playwright
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="case-section">
        <h2 className="section-title" id="approach-heading">
          Test approach
        </h2>
        <ul className="approach-list">
          {study.approach.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="reports-heading" className="case-section">
        <div className="reports-heading">
          <div>
            <p className="eyebrow">Sanitised templates</p>
            <h2 className="section-title" id="reports-heading">
              Bug report gallery
            </h2>
          </div>
          <a
            className="button button-outline"
            download
            href="/sample-bug-report.md"
          >
            Download report template
          </a>
        </div>
        <div className="filter-bar">
          <label>
            <span>Category</span>
            <select
              onChange={(event) => setCategory(event.target.value)}
              value={category}
            >
              <option>All categories</option>
              {bugCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Severity</span>
            <select
              onChange={(event) => setSeverity(event.target.value)}
              value={severity}
            >
              <option>All severities</option>
              {severities.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        {filteredReports.length ? (
          <div aria-live="polite" className="bug-grid">
            {filteredReports.map((report, index) => (
              <article className="bug-card" key={`${report.id}-${index}`}>
                <div className="bug-title-row">
                  <span className="bug-id">{report.id}</span>
                  <span className="bug-tag">{report.category}</span>
                </div>
                <h3>{report.title}</h3>
                <dl className="bug-fields">
                  <div>
                    <dt>Severity / priority</dt>
                    <dd>
                      {report.severity} / {report.priority}
                    </dd>
                  </div>
                  <div>
                    <dt>Environment</dt>
                    <dd>{report.environment}</dd>
                  </div>
                  <div>
                    <dt>Steps to reproduce</dt>
                    <dd>
                      <ol>
                        {report.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                  <div>
                    <dt>Expected / actual</dt>
                    <dd>
                      <strong>Expected:</strong> {report.expected}
                      <br />
                      <strong>Actual:</strong> {report.actual}
                    </dd>
                  </div>
                  <div>
                    <dt>Evidence</dt>
                    <dd>{report.evidence}</dd>
                  </div>
                  <div>
                    <dt>Status / resolution</dt>
                    <dd>{report.status}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        ) : (
          <p aria-live="polite" className="empty-filter">
            No reports match these filters. Add verified categories and
            severities to the TODO templates to use the filters.
          </p>
        )}
      </section>

      <section aria-labelledby="patterns-heading" className="case-section">
        <h2 className="section-title" id="patterns-heading">
          Patterns &amp; takeaways
        </h2>
        <div className="case-grid">
          <div className="case-panel">
            <h3>Patterns and recommendations</h3>
            <p>{study.patterns}</p>
            <p>{study.recommendations}</p>
          </div>
          <div className="case-panel">
            <h3>Product quality</h3>
            <p>{study.impact}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="sample-test-heading" className="case-section">
        <h2 className="section-title" id="sample-test-heading">
          Sample automated test
        </h2>
        <p className="section-copy">
          Illustrative shape only—not evidence of a test that has been run.
          Replace the TODOs with a real, sanitised example.
        </p>
        <pre className="code-sample">
          <code>{samplePlaywrightTest}</code>
        </pre>
      </section>
    </main>
  );
}
