import { ArrowLeft, ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/components/web/router";
import { CallbackForm } from "@/components/web/Forms";
import { Markdown } from "@/components/web/Markdown";
import { cx } from "@/components/web/Ui";
import { formatDate, getPost, posts, type BlogPost } from "@/lib/data/blog";
import { OtherFeatures } from "./FeaturePage";
import { reasons } from "@/lib/data/reasons";
import { CallbackSection, NicolaiWho, ProofBand, ReasonIcon } from "./HomePage";
import { nicolai } from "@/lib/data/testimonials";

const PHONE = "+45 50 28 28 56";
const PHONE_HREF = "tel:+4550282856";
const EMAIL = "info@movena.io";

/* ---------- Bliv ringet op ---------- */

export function CallbackPage() {
  return (
    <div className="mv-home">
      <section className="mv-cbpage">
        <div className="mv-wrap mv-cbpage-grid">
          <div className="mv-cbpage-copy">
            <h1 className="mv-h1 mv-fh1">Lad os tage en uforpligtende snak</h1>
            <p className="mv-lead">
              Udfyld formularen, så ringer vi jer op til en uforpligtende snak. I hører mere om os, og
              vil I se Movena, viser vi det gerne.
            </p>
            <ul className="mv-cbpage-points">
              {["Ingen forpligtelser", "Fokus på jer og jeres hverdag", "Se Movena, hvis I har lyst"].map(
                (point) => (
                  <li key={point}>
                    <Check aria-hidden="true" /> {point}
                  </li>
                ),
              )}
            </ul>
            <div className="mv-cbpage-direct">
              <span>Hellere ringe selv?</span>
              <a href={PHONE_HREF}>
                <Phone strokeWidth={1.5} aria-hidden="true" /> {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail strokeWidth={1.5} aria-hidden="true" /> {EMAIL}
              </a>
            </div>
          </div>
          <CallbackForm />
        </div>
      </section>
      <ProofBand />
    </div>
  );
}

/* ---------- Om os ---------- */

export function AboutPage() {
  return (
    <div className="mv-home">
      <section className="mv-page-hero">
        <div className="mv-wrap">
          <span className="mv-fkicker">Om Movena</span>
          <h1 className="mv-h1 mv-fh1">Alt, jeres flytteforretning behøver. Samlet i én platform.</h1>
          <p className="mv-hero-lead">
            Movena er bygget sammen med flyttebranchen og udvikler sig med jeres forretning.
          </p>
        </div>
      </section>

      <section className="mv-about-reasons">
        <div className="mv-wrap">
          <h2 className="mv-h2">Hvorfor vælge Movena?</h2>
          <ul className="mv-about-grid">
            {reasons.map((reason) => (
              <li key={reason.title}>
                <span className="mv-reason-icon">
                  <ReasonIcon type={reason.icon} />
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mv-about-contact">
        <div className="mv-wrap mv-about-contact-grid">
          <div>
            <h2 className="mv-h2">Direkte linje til os, der har bygget Movena</h2>
            <p className="mv-lead">
              I har direkte linje til os, der har bygget Movena. Vi er tre, og vi tager telefonen
              selv. Support er på dansk og engelsk.
            </p>
          </div>
          <ul className="mv-contact-list">
            <li>
              <Phone strokeWidth={1.5} aria-hidden="true" />
              <a href={PHONE_HREF}>{PHONE}</a>
            </li>
            <li>
              <Mail strokeWidth={1.5} aria-hidden="true" />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <MapPin strokeWidth={1.5} aria-hidden="true" />
              <span>Rådhuspladsen 16, 1550 København</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="mv-story" aria-label="Det siger vores kunder">
        <div className="mv-wrap">
          <figure className="mv-story-figure">
            <blockquote className="mv-story-quote">
              {nicolai.paragraphs.map((text, index) => (
                <p key={index}>
                  {index === 0 && "“"}
                  {text}
                  {index === nicolai.paragraphs.length - 1 && "”"}
                </p>
              ))}
            </blockquote>
            <figcaption className="mv-proof-side mv-story-side">
              <NicolaiWho />
            </figcaption>
          </figure>
        </div>
      </section>

      <ProofBand withNicolai={false} />
      <CallbackSection />
    </div>
  );
}

/* ---------- Blog ---------- */

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <span className="bl-meta">
      {[post.category, formatDate(post.date), post.readTime].filter(Boolean).join(" · ")}
    </span>
  );
}

function PostCard({ post, large }: { post: BlogPost; large?: boolean }) {
  return (
    <Link className={cx("bl-card", large && "is-large")} to={`/blog/${post.slug}`}>
      <span className="bl-cover">
        {post.cover ? (
          <img src={post.cover} alt="" loading={large ? "eager" : "lazy"} />
        ) : (
          <span className="bl-cover-empty" aria-hidden="true">
            <img src="/brand/movena-mark-primary.png" alt="" />
          </span>
        )}
      </span>
      <span className="bl-card-copy">
        <PostMeta post={post} />
        <span className="bl-card-title">{post.title}</span>
        {post.description && <span className="bl-card-text">{post.description}</span>}
        <span className="bl-card-go">
          Læs indlægget <ArrowRight aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

export function BlogIndexPage() {
  const [first, ...rest] = posts;
  return (
    <div className="mv-home">
      <section className="mv-page-hero mv-page-hero-short bl-hero">
        <div className="mv-wrap">
          <span className="mv-fkicker">Blog</span>
          <h1 className="mv-h1 mv-fh1">
            {first ? "Viden til flyttefirmaer" : "Indlæggene er på vej"}
          </h1>
          <p className="mv-hero-lead">
            {first
              ? "Om drift, salg og planlægning i flyttebranchen."
              : "Her kommer viden om drift, salg og planlægning i flyttebranchen. Indtil da tager vi gerne en snak."}
          </p>
        </div>
      </section>
      {first && (
        <section className="bl-list">
          <div className="mv-wrap">
            <PostCard post={first} large />
            {rest.length > 0 && (
              <ul className="bl-grid">
                {rest.map((post) => (
                  <li key={post.slug}>
                    <PostCard post={post} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
      <CallbackSection />
    </div>
  );
}

export function BlogArticlePage({ slug }: { slug: string }) {
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  return (
    <div className="mv-home">
      <article className="bl-article">
        <header className="mv-wrap bl-article-head">
          <Link className="bl-back" to="/blog">
            <ArrowLeft aria-hidden="true" /> Blog
          </Link>
          <PostMeta post={post} />
          <h1 className="mv-h1 mv-fh1">{post.title}</h1>
          {post.description && <p className="bl-article-lead">{post.description}</p>}
          {post.author && <span className="bl-author">Af {post.author}</span>}
        </header>
        {post.cover && (
          <div className="mv-wrap bl-article-cover">
            <img src={post.cover} alt={post.coverAlt} />
          </div>
        )}
        <div className="mv-wrap">
          <div className="mv-prose bl-prose">
            <Markdown source={post.body} />
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="bl-more">
          <div className="mv-wrap">
            <h2 className="mv-h2">Flere indlæg</h2>
            <ul className="bl-grid">
              {more.map((item) => (
                <li key={item.slug}>
                  <PostCard post={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CallbackSection />
    </div>
  );
}

/* ---------- Privatliv og vilkår ---------- */

export function LegalPage({ privacy }: { privacy: boolean }) {
  return (
    <div className="mv-home">
      <section className="mv-page-hero mv-page-hero-short">
        <div className="mv-wrap">
          <span className="mv-fkicker">Juridisk</span>
          <h1 className="mv-h1 mv-fh1">{privacy ? "Privatlivspolitik" : "Vilkår"}</h1>
        </div>
      </section>
      <section className="mv-legal">
        <div className="mv-wrap">
          {privacy ? <PrivacyText /> : <TermsText />}
        </div>
      </section>
    </div>
  );
}

// Privacy policy (GDPR article 13 and the Danish cookie rules). Update the date below when it changes.
function PrivacyText() {
  return (
    <div className="mv-prose">
      <p>
        Her kan I læse, hvilke oplysninger vi behandler, når I bruger movena.io, hvorfor vi gør
        det, hvem der hjælper os med det, og hvilke rettigheder I har.
      </p>
      <h2>Dataansvarlig</h2>
      <p>
        Movena ApS, CVR 46764129, Rådhuspladsen 16, 1550 København. I kan altid kontakte os på{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> eller <a href={PHONE_HREF}>{PHONE}</a>.
      </p>

      <h2>Når I beder om at blive ringet op</h2>
      <p>
        Når I udfylder formularen “Bliv ringet op”, modtager vi jeres rolle, navn, firmanavn og
        telefonnummer. Hvis I vælger det, også e-mail, antal medarbejdere, antal flytninger pr.
        måned og hvilke systemer I bruger i dag. Vi registrerer også, fra hvilken side
        formularen blev sendt.
      </p>
      <p>
        Vi bruger oplysningerne til at ringe jer op, vise jer Movena og følge op på jeres
        henvendelse. Er jeres virksomhed allerede registreret hos os, samler vi henvendelsen
        med det, vi har om virksomheden. Retsgrundlaget er, at I selv har bedt os om at kontakte
        jer (databeskyttelsesforordningens artikel 6, stk. 1, litra b), og vores legitime
        interesse i at besvare henvendelser fra virksomheder, der er interesserede i Movena
        (artikel 6, stk. 1, litra f).
      </p>
      <p>
        Det er frivilligt at give os oplysningerne. Uden navn, firmanavn og telefonnummer kan vi
        dog ikke ringe jer op.
      </p>

      <h2>Når I besøger hjemmesiden</h2>
      <p>
        Når I besøger movena.io, registrerer vores hostingudbyder tekniske oplysninger som
        IP-adresse, browser og tidspunkt i en serverlog. Det er nødvendigt for at kunne vise
        siden og beskytte den mod misbrug, og retsgrundlaget er vores legitime interesse i en
        sikker hjemmeside (artikel 6, stk. 1, litra f).
      </p>
      <p>
        Vi tæller besøg på siderne med Vercel Analytics. Det sker uden cookies og uden at gemme
        noget på jeres enhed, og vi kan ikke se, hvem I er.
      </p>

      <h2>Cookies</h2>
      <p>
        Første gang I besøger movena.io, spørger vi, om I vil acceptere cookies. Jeres svar
        gemmer vi på jeres enhed, så vi ikke spørger igen. Det er nødvendigt for, at siden kan
        huske jeres valg.
      </p>
      <p>
        Siger I ja til statistik, bruger vi Google Analytics til at se, hvilke sider der bliver
        besøgt, og hvordan de bliver brugt. Google Analytics sætter cookies (_ga og _ga_*), som
        gemmes i op til 2 år, og registrerer blandt andet jeres IP-adresse, browser og de sider,
        I ser. Google Ireland Limited behandler oplysningerne på vores vegne, og de kan blive
        overført til Google LLC i USA. Vi gemmer oplysningerne i Google Analytics i højst 14
        måneder. Retsgrundlaget er jeres samtykke (artikel 6, stk. 1, litra a, og
        cookiebekendtgørelsen). Vi sender aldrig navne, telefonnumre eller e-mailadresser til
        Google Analytics.
      </p>
      <p>
        Siger I nej, bruger vi kun det, der er nødvendigt for, at siden virker. I kan til enhver
        tid ændre eller trække jeres samtykke tilbage under “Cookie-indstillinger” nederst på
        siden. Det påvirker ikke den behandling, der skete, før I trak samtykket tilbage.
      </p>

      <h2>Hvor længe vi gemmer oplysningerne</h2>
      <p>
        Oplysninger fra formularen gemmer vi, så længe vi er i dialog med jer, og sletter dem
        senest 2 år efter vores seneste kontakt. Bliver I kunde, gælder i stedet det, der står i
        jeres aftale med os. Serverlogs slettes automatisk efter kort tid.
      </p>

      <h2>Hvem der behandler oplysningerne</h2>
      <p>
        Oplysningerne bruges kun af Movena, og vi sælger dem aldrig videre. Vi bruger disse
        leverandører, som behandler oplysningerne på vores vegne, efter vores instruks og under
        en databehandleraftale:
      </p>
      <ul>
        <li>Vercel, som driver hjemmesiden og tæller besøg.</li>
        <li>Google, som leverer Google Analytics, hvis I har sagt ja til statistik.</li>
        <li>Supabase, som driver vores salgssystem. Oplysningerne opbevares i EU.</li>
        <li>Postmark, som sender os en e-mail med jeres henvendelse.</li>
        <li>Slack, hvor vores team får besked om nye henvendelser.</li>
        <li>Vores e-mailudbyder, når vi skriver sammen med jer.</li>
      </ul>
      <p>
        Nogle af leverandørerne er amerikanske virksomheder, og oplysningerne kan derfor blive
        behandlet i USA. Det sker kun på grundlag af EU-Kommissionens afgørelse om EU-U.S. Data
        Privacy Framework for certificerede virksomheder eller EU-Kommissionens
        standardkontraktbestemmelser. Skriv til os, hvis I vil have en kopi.
      </p>

      <h2>Jeres rettigheder</h2>
      <p>I har ret til at:</p>
      <ul>
        <li>få indsigt i de oplysninger, vi har om jer,</li>
        <li>få forkerte oplysninger rettet,</li>
        <li>få oplysningerne slettet,</li>
        <li>få begrænset vores brug af oplysningerne,</li>
        <li>gøre indsigelse mod, at vi bruger oplysningerne på grundlag af legitim interesse,</li>
        <li>få de oplysninger, I selv har givet os, udleveret i et almindeligt format (dataportabilitet).</li>
      </ul>
      <p>
        Skriv til <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, så svarer vi inden for en måned. Vi
        bruger ikke oplysningerne til automatiske afgørelser eller profilering.
      </p>
      <p>
        Er I utilfredse med, hvordan vi behandler jeres oplysninger, kan I klage til
        Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby, på{" "}
        <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer">
          datatilsynet.dk
        </a>
        .
      </p>

      <h2>Ændringer</h2>
      <p>
        Vi opdaterer politikken, når vi ændrer, hvordan vi behandler oplysninger. Senest
        opdateret: 27. november 2026.
      </p>
    </div>
  );
}

function TermsText() {
  return (
    <div className="mv-prose">
      <p>
        Vilkårene for at bruge Movena står i den aftale, I indgår med os. Vil I læse dem, før I
        siger ja, sender vi dem gerne.
      </p>
      <p>
        Skriv til <a href={`mailto:${EMAIL}`}>{EMAIL}</a> eller ring på{" "}
        <a href={PHONE_HREF}>{PHONE}</a>.
      </p>
    </div>
  );
}

/* ---------- 404 ---------- */

export function NotFoundPage() {
  return (
    <div className="mv-home">
      <section className="mv-page-hero mv-page-hero-short">
        <div className="mv-wrap">
          <span className="mv-fkicker">404</span>
          <h1 className="mv-h1 mv-fh1">Siden blev ikke fundet</h1>
          <p className="mv-hero-lead">Den side, du leder efter, findes ikke eller er blevet flyttet.</p>
          <div className="mv-hero-links mv-page-links">
            <Link className="mv-hero-cta" to="/">
              Gå til forsiden <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="mv-hero-tel" to="/bliv-ringet-op">
              Bliv ringet op
            </Link>
          </div>
        </div>
      </section>
      <OtherFeatures />
    </div>
  );
}
