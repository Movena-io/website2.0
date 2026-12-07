import { ArrowLeft, ArrowRight, Plug } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/components/web/router";
import { Markdown } from "@/components/web/Markdown";
import { cx } from "@/components/web/Ui";
import { formatDate } from "@/lib/data/blog";
import { getGuide } from "@/lib/data/integrationGuides";
import { getIntegration, integrations, isMissing, type Integration } from "@/lib/data/integrations";
import { HeadRow, OtherFeatures } from "./FeaturePage";
import { CallbackSection } from "./HomePage";

/*
  Integrations: an overview, one page per integration (the feature-page template) and one
  setup guide per integration (the blog-post layout). Linked from the footer only.
*/

/** Text from the data, with placeholders marked so they stand out in the preview. */
function T({ children }: { children: string }) {
  return isMissing(children) ? <mark className="ig-missing">{children}</mark> : <>{children}</>;
}

function Logo({ integration }: { integration: Integration }) {
  // Without a logo file the card shows the name as its title only.
  return integration.logo ? <img className="ig-logo" src={integration.logo} alt="" /> : null;
}

/* ---------- /da/integrationer ---------- */

export function IntegrationsIndexPage() {
  return (
    <div className="mv-home mv-feature ig-page">
      <section className="ig-hero" data-enter>
        <div className="mv-wrap ig-hero-inner">
          <span className="fx-eyebrow">Integrationer</span>
          <h1 className="mv-h1 fx-h1">
            Forbind Movena med jeres andre programmer
          </h1>
          <p className="fx-lead">
            Så taster I ikke det samme ind to gange. Lige nu kan Movena forbindes med Dinero.
          </p>
        </div>
      </section>
      <section className="ig-list">
        <div className="mv-wrap">
          <h2 className="sr-only">Alle integrationer</h2>
          <ul className="ig-grid">
            {integrations.map((integration) => (
              <li key={integration.slug}>
                <Link className="mv-fother ig-card" to={`/integrationer/${integration.slug}`}>
                  <Logo integration={integration} />
                  <span className="mv-fother-title">
                    {integration.name}
                    {integration.status === "soon" && <span className="mv-soon">Kommer snart</span>}
                  </span>
                  <span className="mv-fother-text">
                    <T>{integration.description}</T>
                  </span>
                  <ArrowRight className="mv-fother-go" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallbackSection />
    </div>
  );
}

/* ---------- /da/integrationer/<slug> ---------- */

/*
  What travels between Movena and the partner, drawn as two systems with labelled arrows.
  Not an app screen: a diagram of facts from the app code, so nothing here pretends to be the product.
*/
function FlowVisual({ integration }: { integration: Integration }) {
  const { flow } = integration;
  return (
    <div className="ig-flow" role="group" aria-label={`${flow.out.join(" og ")} sendes fra Movena til ${integration.name}. ${flow.back.join(", ")} hentes tilbage ${flow.backNote.toLowerCase()}.`}>
      <div className="ig-flow-node">
        <img src="/brand/movena-horizontal-primary.png" alt="" />
      </div>
      <div className="ig-flow-lines" aria-hidden="true">
        {flow.out.map((label) => (
          <div className="ig-flow-line is-out" key={label}>
            <span className="ig-flow-chip">{label}</span>
            <ArrowRight strokeWidth={1.5} />
          </div>
        ))}
        <div className="ig-flow-line is-back">
          <ArrowLeft strokeWidth={1.5} />
          <span className="ig-flow-chip">{flow.back.join(" · ")}</span>
          <small>{flow.backNote}</small>
        </div>
      </div>
      {integration.website ? (
        <a className="ig-flow-node" href={integration.website} target="_blank" rel="noopener">
          {integration.logo ? (
            <img src={integration.logo} alt={integration.name} />
          ) : (
            <span className="ig-flow-name">{integration.name}</span>
          )}
        </a>
      ) : (
        <div className="ig-flow-node">
          {integration.logo ? (
            <img src={integration.logo} alt="" />
          ) : (
            <span className="ig-flow-name">{integration.name}</span>
          )}
        </div>
      )}
    </div>
  );
}

export function IntegrationPage({ slug }: { slug: string }) {
  const integration = getIntegration(slug);
  if (!integration) notFound();
  const hasGuide = Boolean(getGuide(slug));
  const guideUrl = `/integrationer/${integration.slug}/opsaetning`;
  return (
    <div className={cx("mv-home mv-feature ig-page", `ig-${integration.slug}`)}>
      {/* 1. Hero: the text, and what moves between the two systems. */}
      <section className="fx-hero is-split ig-int-hero" data-enter>
        <div className="mv-wrap fx-split">
          <div className="fx-split-copy">
            <span className="mv-fkicker">
              <Plug strokeWidth={1.5} aria-hidden="true" /> Integration · {integration.name}
            </span>
            <h1 className="mv-h1 fx-h1">
              <T>{integration.hero.title}</T>
            </h1>
            <p className="fx-lead">
              <T>{integration.hero.lead}</T>
            </p>
            <div className="mv-hero-links fx-links">
              <Link className="mv-hero-cta" to="/bliv-ringet-op">
                Bliv ringet op <ArrowRight aria-hidden="true" />
              </Link>
              <a className="mv-hero-tel" href="tel:+4550282856">
                +45 50 28 28 56
              </a>
            </div>
            {hasGuide && (
              <Link className="ig-guide-link" to={guideUrl}>
                Se opsætningsguiden <ArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
          <div className="ig-hero-shot">
            <FlowVisual integration={integration} />
          </div>
        </div>
      </section>

      {/* 2. Kender I det? */}
      <section className="fx-problem ig-problem">
        <div className="mv-wrap">
          <HeadRow
            eyebrow={<span className="fx-eyebrow">Kender I det?</span>}
            title={
              <>
                <T>{integration.problem.title}</T>
                {integration.problem.rest && <span className="fx-grey"> {integration.problem.rest}</span>}
              </>
            }
          >
            <p className="fx-text">
              <T>{integration.problem.text}</T>
            </p>
          </HeadRow>
        </div>
      </section>

      {/* 3. What goes to the partner, and what Movena leaves alone. */}
      <section className="fx-solution">
        <div className="mv-wrap">
          <HeadRow title={<T>{integration.solution.title}</T>} className="is-big">
            <p className="fx-text">
              <T>{integration.solution.lead}</T>
            </p>
          </HeadRow>
          <ul className="ig-cards">
            {integration.cards.map(({ icon: Icon, tag, title, text }) => (
              <li className="ig-card-info" key={tag}>
                <Icon strokeWidth={1.5} aria-hidden="true" />
                <span className="mv-tag">{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <ul className="ig-promises">
            {integration.promises.map((promise) => (
              <li key={promise.title}>
                <strong>{promise.title}</strong>
                <span>{promise.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Getting started, on navy. */}
      <section className="fx-deep ig-start">
        <div className="mv-wrap">
          <HeadRow title="Sådan kommer I i gang">
            <div className="ig-needs">
              <span className="ig-needs-title">Det skal I bruge</span>
              <ul>
                {integration.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </HeadRow>
          <ol className="ig-steps">
            {integration.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {hasGuide && (
            <Link className="ig-guide-link is-light" to={guideUrl}>
              Se hele guiden med billeder <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      {/* 5. The rest of Movena, for visitors who come from the partner. */}
      <OtherFeatures />
      <CallbackSection />
    </div>
  );
}

/* ---------- /da/integrationer/<slug>/opsaetning ---------- */

export function IntegrationGuidePage({ slug }: { slug: string }) {
  const integration = getIntegration(slug);
  const guide = getGuide(slug);
  if (!integration || !guide) notFound();
  return (
    <div className="mv-home ig-page">
      <article className="bl-article">
        <header className="mv-wrap bl-article-head">
          <Link className="bl-back" to={`/integrationer/${integration.slug}`}>
            <ArrowLeft aria-hidden="true" /> {integration.name}
          </Link>
          {guide.updated && <span className="ig-updated">Opdateret {formatDate(guide.updated)}</span>}
          <h1 className="mv-h1 mv-fh1">{guide.title}</h1>
          {guide.description && (
            <p className="bl-article-lead">
              <T>{guide.description}</T>
            </p>
          )}
        </header>
        <div className="mv-wrap">
          <div className="mv-prose bl-prose ig-prose">
            <Markdown source={guide.body} />
          </div>
        </div>
      </article>
      <CallbackSection />
    </div>
  );
}
