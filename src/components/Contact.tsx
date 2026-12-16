import { useId, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Loader2, Mail } from "lucide-react";

import { contact, site } from "@/lib/content";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { EASE_OUT_EXPO, revealChild, revealParent, VIEWPORT } from "@/lib/motion";
import { Magnetic } from "./Magnetic";
import { SectionHeading } from "./SectionHeading";
import { Socials } from "./Socials";

type Field = "name" | "email" | "message";
const empty: Record<Field, string> = { name: "", email: "", message: "" };

const fieldClass =
  "peer block w-full rounded-soft border border-line bg-surface-2 px-5 pb-3 pt-7 text-base text-foreground placeholder:text-transparent focus-visible:border-brand aria-[invalid=true]:border-destructive";
const labelClass =
  "pointer-events-none absolute left-5 top-2.5 text-xs font-medium text-muted-foreground transition-all duration-200 peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-brand-strong";

export function Contact() {
  const uid = useId();
  const [values, setValues] = useState(empty);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
      }
    },
  });
  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  const change = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSent(false);
    if (errors[field]) setErrors(({ [field]: _removed, ...rest }) => rest);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse({ ...values, trap });
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = (["name", "email", "message"] as const).find((f) => next[f]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const field = (name: Field, type: "text" | "email" | "textarea", autoComplete: string) => {
    const id = `${uid}-${name}`;
    const error = errors[name];
    const shared = {
      id,
      name,
      placeholder: contact.labels[name],
      value: values[name],
      required: true,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${id}-error` : undefined,
    } as const;
    return (
      <div>
        <div className="relative">
          {type === "textarea" ? (
            <textarea
              {...shared}
              rows={5}
              maxLength={2000}
              onChange={(e) => change(name, e.target.value)}
              className={`${fieldClass} resize-y`}
            />
          ) : (
            <input
              {...shared}
              type={type}
              autoComplete={autoComplete}
              maxLength={name === "name" ? 100 : 255}
              onChange={(e) => change(name, e.target.value)}
              className={fieldClass}
            />
          )}
          <label htmlFor={id} className={labelClass}>
            {contact.labels[name]}
          </label>
        </div>
        {error ? (
          <p id={`${id}-error`} className="mt-2 text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 outline-hidden sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="contact-heading" eyebrow={contact.eyebrow} heading={contact.heading} intro={contact.invite} />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={revealParent}
            className="mt-12 space-y-10"
          >
            <motion.div variants={revealChild}>
              <p className="eyebrow">{contact.emailLabel}</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex min-h-11 max-w-full items-center gap-3 text-xl font-semibold tracking-tight underline-offset-8 hover:text-brand-strong hover:underline sm:text-2xl"
              >
                <Mail className="size-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-all">{site.email}</span>
                <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
              </a>
            </motion.div>
            <motion.div variants={revealChild}>
              <p className="eyebrow">{contact.socialsLabel}</p>
              <Socials className="mt-3" />
            </motion.div>
          </motion.div>
        </div>

        <motion.form
          noValidate
          onSubmit={onSubmit}
          aria-label="Contact form"
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={revealParent}
          className="rounded-card border border-line bg-surface p-6 sm:p-10"
        >
          <div className="space-y-4">
            <motion.div variants={revealChild}>{field("name", "text", "name")}</motion.div>
            <motion.div variants={revealChild}>{field("email", "email", "email")}</motion.div>
            <motion.div variants={revealChild}>{field("message", "textarea", "off")}</motion.div>
          </div>
          {/* Hidden from people; bots that fill it are stored but not forwarded. */}
          <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
            <label>
              Company
              <input tabIndex={-1} autoComplete="off" name="company" value={trap} onChange={(e) => setTrap(e.target.value)} />
            </label>
          </div>

          <motion.div variants={revealChild} className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <motion.button
                layout
                type="submit"
                aria-disabled={mutation.isPending}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className={`inline-flex h-14 items-center justify-center overflow-hidden rounded-full px-8 text-base font-semibold text-surface transition-colors duration-[400ms] ${
                  sent ? "bg-ink" : "bg-brand shadow-brand"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    layout="position"
                    key={sent ? "sent" : mutation.isPending ? "sending" : "idle"}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    {sent ? (
                      <>
                        <Check className="size-5" aria-hidden="true" />
                        {contact.sent}
                      </>
                    ) : mutation.isPending ? (
                      <>
                        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                        {contact.sending}
                      </>
                    ) : (
                      contact.submit
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </Magnetic>
            <p role="status" className={`text-sm font-medium ${failed ? "text-destructive" : "text-muted-foreground"}`}>
              {sent ? contact.sentNote : failed ? contact.error : ""}
            </p>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}
