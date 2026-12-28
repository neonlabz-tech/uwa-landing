"use client";
import { FormEvent, useState } from "react";
import { useLang } from "./LangProvider";
import { t } from "@/lib/site";

const TO = "mpkuwu@gmail.com";

/**
 * Checks the fields, then opens the visitor's own email app with the message filled in, addressed to the society.
 * To send straight from the page instead, replace the window.location line with a call to the chosen mail service.
 */
export default function ContactForm() {
  const { lang } = useLang();
  const f = t.contact.form;
  const [done, setDone] = useState(false);
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const d = new FormData(ev.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const body = `${v("message")}\n\n${v("name")}\n${v("email")}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`${v("subject")} - ${v("name")}`)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };
  return (
    <form className="c-form" onSubmit={submit}>
      <h2 className="sec-title">{f.title[lang]}</h2>
      <div className="c-two">
        <label>{f.name[lang]}<input name="name" required maxLength={80} autoComplete="name" pattern=".*\S.*" /></label>
        <label>{f.email[lang]}<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
      </div>
      <label>{f.subject[lang]}<input name="subject" required maxLength={120} pattern=".*\S.*" /></label>
      <label>{f.message[lang]}<textarea name="message" required rows={5} maxLength={1500} /></label>
      <button type="submit" className="btn maroon">{f.send[lang]}</button>
      <p className="c-note" role="status">{done ? f.done[lang] : f.note[lang]}{done && <> <a href={`mailto:${TO}`}>{TO}</a></>}</p>
    </form>
  );
}
