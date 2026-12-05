"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { LandingCopy } from "@/lib/home/landing-copy";

type State = "idle" | "loading" | "success" | "error";

// Same fields as the live WordPress form. Submits through the existing /api/lead route.
export function HomeLeadForm({ copy }: { copy: LandingCopy["form"] }) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const note = [
      `${copy.noteLabels.level}: ${get("level")}`,
      `${copy.noteLabels.intake}: ${get("intake")}`,
      get("note") && `${copy.noteLabels.question}: ${get("note")}`,
    ]
      .filter(Boolean)
      .join("\n");

    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: get("name"),
          phone: get("phone"),
          email: get("email"),
          gpa: get("lang"),
          level: get("level"),
          intake: get("intake"),
          languageLevel: get("lang"),
          question: get("note"),
          website: get("website"), // honeypot, rejected server-side when filled
          note,
        }),
      });
      const result = (await res.json()) as { success: boolean };
      if (!res.ok || !result.success) {
        setState("error");
        setMessage(copy.error);
        return;
      }
      setState("success");
      setMessage(copy.success);
      form.reset();
    } catch {
      setState("error");
      setMessage(copy.error);
    }
  };

  return (
    <form className="form reveal" id="consult-form" onSubmit={onSubmit}>
      <h3>{copy.title}</h3>
      <div className="hp" aria-hidden="true">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-name">{copy.name}</label>
          <input id="f-name" name="name" required maxLength={100} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="f-phone">{copy.phone}</label>
          <input id="f-phone" name="phone" type="tel" required pattern="[0-9+\(\).\s\-]{8,20}" autoComplete="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-email">{copy.email}</label>
        <input id="f-email" name="email" type="email" autoComplete="email" />
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-level">{copy.level}</label>
          <select id="f-level" name="level" required defaultValue="">
            <option value="">{copy.levelPlaceholder}</option>
            {copy.levels.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-intake">{copy.intake}</label>
          <select id="f-intake" name="intake">
            {copy.intakes.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-lang">{copy.lang}</label>
        <input id="f-lang" name="lang" maxLength={200} placeholder={copy.langPlaceholder} />
      </div>
      <div className="field">
        <label htmlFor="f-note">{copy.note}</label>
        <textarea id="f-note" name="note" rows={3} maxLength={2000} placeholder={copy.notePlaceholder} />
      </div>
      <button className="btn btn--primary" type="submit" style={{ width: "100%" }} disabled={state === "loading"}>
        {state === "loading" ? copy.sending : copy.submit}
      </button>
      {message && (
        <p className="form-note" role="status" style={{ color: state === "error" ? "#b3261e" : undefined }}>
          {message}
        </p>
      )}
      <p className="form-note">{copy.privacy}</p>
    </form>
  );
}
