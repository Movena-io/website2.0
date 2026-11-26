"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link } from "./router";
import { cx } from "./Ui";

// The server endpoint that sends the lead to Movena Sales, Slack and email (app/api/lead).
const FORM_ENDPOINT = "/api/lead";

/*
  "Bliv ringet op" in four short steps, so it never looks like a long form:
  1. Rolle  2. Navn og firma  3. Kontakt  4. Om firmaet.
  Choices are buttons, not dropdowns. Only role, name, company and phone are required.
*/

const roles = ["Ejer", "Daglig leder", "Kontor og planlægning", "Andet"];
const employeeOptions = ["1–5", "6–15", "16–30", "30+"];
const moveOptions = ["1–20", "21–50", "51–100", "101–200", "201–300", "300+"];
const systemOptions = ["Regneark", "Papir og kalender", "Flere forskellige systemer", "Et andet branchesystem"];

const stepTitles = ["Hvad er din rolle?", "Hvem er du?", "Hvordan fanger vi dig?", "Fortæl lidt om jeres firma"];

type Data = {
  rolle: string;
  navn: string;
  firma: string;
  telefon: string;
  email: string;
  medarbejdere: string;
  flytninger: string;
  systemer: string[];
};

const empty: Data = {
  rolle: "",
  navn: "",
  firma: "",
  telefon: "",
  email: "",
  medarbejdere: "",
  flytninger: "",
  systemer: [],
};

function Choice({
  options,
  value,
  onPick,
  multi,
  columns = 2,
}: {
  options: string[];
  value: string | string[];
  onPick: (option: string) => void;
  multi?: boolean;
  columns?: number;
}) {
  return (
    <div className="sf-choices" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {options.map((option) => {
        const on = multi ? (value as string[]).includes(option) : value === option;
        return (
          <button
            type="button"
            key={option}
            className={cx("sf-choice", on && "is-on")}
            aria-pressed={on}
            onClick={() => onPick(option)}
          >
            {on && <Check aria-hidden="true" />}
            {option}
          </button>
        );
      })}
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  optional,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  optional?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <div className={cx("sf-field", error && "has-error")}>
      <label htmlFor={id}>
        {label}
        {optional && <em> valgfrit</em>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <small id={`${id}-error`} role="alert">
          {error}
        </small>
      )}
    </div>
  );
}

export function CallbackForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  // True only after the visitor has used the form. Opening a page must never move
  // focus (and with it the scroll position) down to the form.
  const used = useRef(false);

  // After a step change, move focus to the new question so keyboard and screen-reader
  // users follow along, without scrolling the page.
  useEffect(() => {
    if (!used.current) return;
    titleRef.current?.focus({ preventScroll: true });
  }, [step, sent]);

  const go = (target: number) => {
    used.current = true;
    setStep(target);
  };

  const set = <K extends keyof Data>(key: K, value: Data[K]) => {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const check = (index: number) => {
    const next: Record<string, string> = {};
    if (index === 0 && !data.rolle) next.rolle = "Vælg den, der passer bedst.";
    if (index === 1) {
      if (!data.navn.trim()) next.navn = "Skriv dit navn.";
      if (!data.firma.trim()) next.firma = "Skriv firmanavnet.";
    }
    if (index === 2) {
      if (data.telefon.replace(/\D/g, "").length < 8) next.telefon = "Skriv et telefonnummer på mindst 8 cifre.";
      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) next.email = "Tjek e-mailadressen.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    if (check(step)) go(Math.min(step + 1, 3));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (step < 3) {
      next();
      return;
    }
    setFailed(false);
    used.current = true;
    if (!FORM_ENDPOINT) {
      setSent(true);
      return;
    }
    setSending(true);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, side: window.location.pathname, website: honeypot }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="callback-form sf sf-done" role="status">
        <span className="sf-done-ico">
          <Check aria-hidden="true" />
        </span>
        <h3 ref={titleRef} tabIndex={-1}>
          Tak, {data.navn.split(" ")[0]}
        </h3>
        <p>Vi ringer til dig hurtigst muligt på {data.telefon}.</p>
      </div>
    );
  }

  return (
    <form className="callback-form sf" onSubmit={submit} noValidate>
      {/* Hidden from people; bots fill it in, and the server then drops the request. */}
      <input
        className="sf-trap"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
      />
      <div className="sf-top">
        <span className="sf-label">Bliv ringet op</span>
        <span className="sf-count">
          Trin {step + 1} af 4
        </span>
      </div>
      <div className="sf-progress" aria-hidden="true">
        {stepTitles.map((title, index) => (
          <span key={title} className={cx(index <= step && "is-on")} />
        ))}
      </div>

      <div className="sf-step" key={step}>
        <h3 ref={titleRef} tabIndex={-1} className="sf-title">
          {stepTitles[step]}
        </h3>

        {step === 0 && (
          <>
            <Choice
              options={roles}
              value={data.rolle}
              onPick={(option) => {
                set("rolle", option);
                go(1);
              }}
            />
            {errors.rolle && <small className="sf-error" role="alert">{errors.rolle}</small>}
          </>
        )}

        {step === 1 && (
          <div className="sf-fields">
            <Input label="Navn" value={data.navn} onChange={(value) => set("navn", value)} error={errors.navn} placeholder="Dit navn" autoComplete="name" />
            <Input label="Firmanavn" value={data.firma} onChange={(value) => set("firma", value)} error={errors.firma} placeholder="Jeres flyttefirma" autoComplete="organization" />
          </div>
        )}

        {step === 2 && (
          <div className="sf-fields">
            <Input label="Telefonnummer" type="tel" value={data.telefon} onChange={(value) => set("telefon", value)} error={errors.telefon} placeholder="12 34 56 78" autoComplete="tel" />
            <Input label="E-mail" type="email" value={data.email} onChange={(value) => set("email", value)} error={errors.email} placeholder="navn@firma.dk" optional autoComplete="email" />
          </div>
        )}

        {step === 3 && (
          <div className="sf-groups">
            <fieldset>
              <legend>Antal medarbejdere</legend>
              <Choice options={employeeOptions} value={data.medarbejdere} onPick={(option) => set("medarbejdere", option)} columns={4} />
            </fieldset>
            <fieldset>
              <legend>Flytninger pr. måned</legend>
              <Choice options={moveOptions} value={data.flytninger} onPick={(option) => set("flytninger", option)} columns={3} />
            </fieldset>
            <fieldset>
              <legend>
                Hvad bruger I i dag? <em>vælg gerne flere</em>
              </legend>
              <Choice
                options={systemOptions}
                value={data.systemer}
                multi
                onPick={(option) =>
                  set(
                    "systemer",
                    data.systemer.includes(option)
                      ? data.systemer.filter((item) => item !== option)
                      : [...data.systemer, option],
                  )
                }
              />
            </fieldset>
          </div>
        )}
      </div>

      <div className="sf-nav">
        {step > 0 ? (
          <button type="button" className="sf-back" onClick={() => go(step - 1)}>
            <ArrowLeft aria-hidden="true" /> Tilbage
          </button>
        ) : (
          <span />
        )}
        {step > 0 && step < 3 && (
          <button type="submit" className="button button-primary sf-next">
            Næste <ArrowRight aria-hidden="true" />
          </button>
        )}
        {step === 3 && (
          <button type="submit" className="button button-primary sf-next" disabled={sending}>
            {sending ? "Sender..." : "Bliv ringet op"}
          </button>
        )}
      </div>

      {failed && (
        <p className="sf-error" role="alert">
          Noget gik galt. Ring til os på +45 50 28 28 56.
        </p>
      )}
      {step === 3 && (
        <p className="sf-consent">
          Vi bruger oplysningerne til at ringe jer op. Læs mere i vores{" "}
          <Link to="/privatliv">privatlivspolitik</Link>.
        </p>
      )}
    </form>
  );
}
