import { useTranslations } from "next-intl";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section
      aria-labelledby="contact-title"
      className="reading-column flex flex-col gap-(--space-heading-body)"
    >
      <h2 id="contact-title" className="section-heading">
        {t("title")}
      </h2>
      <p className="editorial-body">{t("description")}</p>
    </section>
  );
}
