"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "react-hot-toast";
import apiClient from "@/libs/api";
import config from "@/config";
import { getAttribution } from "@/libs/attribution";

const CALENDAR_REDIRECT_URL = "https://calendar.app.google/KE5eYDUF4qy11yVz9";

/** Meta Pixel: Lead (evento estándar que optimiza Meta) + CompleteRegistration
 *  (se mantiene por compatibilidad). El eventID es el mismo que se envía por
 *  Conversions API desde el servidor, así Meta no cuenta el lead dos veces. */
function trackMetaLead(eventId, interest) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_name: interest || "contacto" }, { eventID: eventId });
    window.fbq("track", "CompleteRegistration", {}, { eventID: `${eventId}-cr` });
  }
}

/** Google Ads: conversión "Enviar formulario de clientes potenciales", con
 *  datos del usuario para conversiones avanzadas (Google los hashea).
 *  Si gtag aún no cargó (lazyOnload), se encola en dataLayer y se envía al cargar. */
function trackGoogleAdsLead(email, phone) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
  const userData = {};
  if (email) userData.email = email.trim().toLowerCase();
  if (phone) {
    const digits = phone.replace(/[^\d+]/g, "");
    if (digits.startsWith("+")) userData.phone_number = digits;
  }
  if (Object.keys(userData).length) window.gtag("set", "user_data", userData);
  window.gtag("event", "conversion", {
    send_to: "AW-18581299087/_JhVCLGMsrodEI-_oJxF",
    value: 1.0,
    currency: "CLP",
  });
}

/** GA4 (G-BL178EBQYH): eventos propios del formulario. generate_lead es el
 *  evento clave que cuenta leads; contact_form_step mide en qué paso se cae
 *  la gente. Si gtag aún no cargó, se encola en dataLayer. */
const GA4_ID = "G-BL178EBQYH";
export function trackGa4(eventName, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
  window.gtag("event", eventName, {
    send_to: GA4_ID,
    page_path: window.location.pathname,
    ...params,
  });
}

function newEventId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `lead-${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  }
}

// Solo 3 campos obligatorios: menos fricción para leads que llegan de anuncios.
const REQUIRED_FIELDS = ["name", "email", "phone"];
// Formulario en 3 pasos (multistep): cada paso pide poco → más gente lo termina.
const TOTAL_STEPS = 3;
const STEP_REQUIRED = [["name", "email"], ["phone"], []];

const ClientForm = ({ extraStyle, initialValues = {} }) => {
  const t = useTranslations("clientForm");
  const searchParams = useSearchParams();
  const showInvestmentField = searchParams?.get("sd") === "true";
  // ?origen= identifica la página del sitio que trajo la visita (blog-patentes,
  // agentes-ia, etc.). Viaja en el correo del lead y en generate_lead.
  const origen = (searchParams?.get("origen") || "").slice(0, 80);

  const [formData, setFormData] = useState({
    name: initialValues.name || "",
    email: initialValues.email || "",
    phone: initialValues.phone || "",
    companyName: initialValues.companyName || "",
    role: initialValues.role || "",
    companySize: initialValues.companySize || "",
    website: initialValues.website || "",
    additionalInfo: initialValues.additionalInfo || "",
    interest: initialValues.interest || "",
    canInvest: "",
  });

  const [step, setStep] = useState(0);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const errors = {};
    REQUIRED_FIELDS.forEach((field) => {
      if (!formData[field]) errors[field] = t("errors.required");
    });
    if (showInvestmentField && !formData.canInvest) {
      errors.canInvest = t("errors.investmentRequired");
    }
    return errors;
  };

  const validateStep = (s) => {
    const errors = {};
    (STEP_REQUIRED[s] || []).forEach((field) => {
      if (!formData[field]) errors[field] = t("errors.required");
    });
    if (s === TOTAL_STEPS - 1 && showInvestmentField && !formData.canInvest) {
      errors.canInvest = t("errors.investmentRequired");
    }
    return errors;
  };

  const goNext = () => {
    const errors = validateStep(step);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      const message = t("errors.required");
      setFormError(message);
      toast.error(message);
      document.getElementById(Object.keys(errors)[0])?.focus();
      return;
    }
    setFormError("");
    setFieldErrors({});
    trackGa4("contact_form_step", { form_step: step + 2 });
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  };

  const goBack = () => {
    setFormError("");
    setStep((s) => Math.max(0, s - 1));
  };

  // Enter en un campo: avanza de paso (o envía si es el último), sin recargar.
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
      e.preventDefault();
      if (step < TOTAL_STEPS - 1) goNext();
      else submitForm();
    }
  };

  // Envío real: se llama SOLO desde el botón del último paso (nunca por submit
  // implícito), para que avanzar de paso jamás dispare el envío por accidente.
  const submitForm = async () => {
    const errors = validate();
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      // Volver al primer paso que tenga un error.
      const firstErr = Object.keys(errors)[0];
      const stepWithErr = STEP_REQUIRED.findIndex((fs) => fs.includes(firstErr));
      if (stepWithErr >= 0) setStep(stepWithErr);
      const message = errors.canInvest && Object.keys(errors).length === 1
        ? t("errors.investmentRequired")
        : t("errors.required");
      setFormError(message);
      toast.error(message);
      setTimeout(() => document.getElementById(firstErr)?.focus(), 0);
      return;
    }

    setFormError("");
    setIsLoading(true);

    const normalizedWebsite = formData.website.trim()
      ? /^https?:\/\//i.test(formData.website.trim())
        ? formData.website.trim()
        : `https://${formData.website.trim()}`
      : "";

    // El servicio de interés lo eligió el visitante en la pantalla inicial
    // "¿Qué te interesa?" (o llegó por ?servicio= del anuncio). Va como campo
    // propio y legible para que aparezca claro en el correo del lead.
    const interestLabel = formData.interest
      ? t(`interestOptions.${formData.interest}`)
      : "";

    const eventId = newEventId();
    const payload = {
      ...formData,
      website: normalizedWebsite,
      interest: interestLabel,
      eventId,
      origen,
      attribution: getAttribution(),
    };

    try {
      await apiClient.post("/client", payload);
      trackMetaLead(eventId, interestLabel);
      trackGoogleAdsLead(formData.email, formData.phone);
      const leadSent = new Promise((resolve) => {
        trackGa4("generate_lead", {
          lead_source: "contact_form",
          interest: formData.interest || "sin_elegir",
          origen: origen || "sin_origen",
          value: 1,
          currency: "CLP",
          transport_type: "beacon",
          event_callback: resolve,
          event_timeout: 3500,
        });
      });

      if (showInvestmentField && formData.canInvest === "no") {
        toast.success(t("toast.cannotInvest"));
      } else {
        toast.success(t("toast.redirecting"));
        // gtag agrupa los eventos antes de enviarlos: si redirigimos al
        // calendario a los 1,5 s, generate_lead se pierde (prueba del
        // 11-12-2026). Esperamos el aviso de GA4, con un máximo de 4 s.
        let redirected = false;
        const redirect = () => {
          if (redirected) return;
          redirected = true;
          window.location.href = CALENDAR_REDIRECT_URL;
        };
        const minDelay = new Promise((r) => setTimeout(r, 1500));
        Promise.all([minDelay, leadSent]).then(redirect);
        setTimeout(redirect, 4000);
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        companyName: "",
        role: "",
        companySize: "",
        website: "",
        additionalInfo: "",
        interest: "",
        canInvest: "",
      });
      setStep(0);
    } catch (error) {
      console.error("Error submitting form:", error);
      const message = error.message || t("errors.submitError");
      setFormError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const inputClasses =
    "w-full px-3 py-2 bg-cyan-950/50 border border-cyan-800/30 rounded-md text-cyan-50 placeholder:text-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent";
  const errorClasses = "border-red-400 focus:ring-red-400";
  const fieldClass = (field) =>
    `${inputClasses} ${fieldErrors[field] ? errorClasses : ""}`;

  const renderError = (field) =>
    fieldErrors[field] ? (
      <p id={`${field}-error`} role="alert" className="text-red-300 text-xs mt-1">
        {fieldErrors[field]}
      </p>
    ) : null;

  const ariaProps = (field) =>
    fieldErrors[field]
      ? { "aria-invalid": true, "aria-describedby": `${field}-error` }
      : {};

  const requiredLabel = (label) => (
    <>
      {label} <span aria-hidden="true">*</span>
      <span className="sr-only">{` (${t("requiredHint")})`}</span>
    </>
  );

  const isLast = step === TOTAL_STEPS - 1;

  return (
    <div className={`w-full max-w-2xl mx-auto ${extraStyle ? extraStyle : ""}`}>
      <div
        className="bg-transparent border border-cyan-800/20 rounded-lg p-8"
        style={{ backgroundColor: config.colors.background }}
      >
        <div className="mb-6">
          <h2 className="text-2xl lg:text-3xl font-bold text-cyan-50 mb-2">
            {t("getInTouch")}
          </h2>
          <p className="text-cyan-300">{t("tellUs")}</p>
        </div>

        {/* Barra de progreso: motiva a llegar hasta el final. */}
        <div className="mb-2 flex gap-1.5" aria-hidden="true">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full ${
                i <= step ? "bg-teal-500" : "bg-cyan-900"
              }`}
            />
          ))}
        </div>
        <p className="text-teal-300 text-xs mb-6">
          {t("multistep.progress")} {step + 1} / {TOTAL_STEPS}
        </p>

        <form
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
          onKeyDown={handleKeyDown}
          id="form"
          name="form"
          noValidate
          aria-describedby={formError ? "form-error" : undefined}
        >
          {formError && (
            <div
              id="form-error"
              role="alert"
              aria-live="assertive"
              className="rounded-md border border-red-400/50 bg-red-950/50 px-4 py-3 text-sm text-red-200"
            >
              {formError}
            </div>
          )}

          {/* Paso 1: datos de contacto básicos (lo más fácil primero). */}
          {step === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-cyan-50 uppercase text-xs block">
                  {requiredLabel(t("fields.fullName"))}
                </label>
                <input
                  id="name" name="name" type="text" autoComplete="name" required
                  aria-required="true" value={formData.name}
                  onChange={updateField("name")} className={fieldClass("name")}
                  placeholder={t("placeholders.fullName")} {...ariaProps("name")}
                />
                {renderError("name")}
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-cyan-50 uppercase text-xs block">
                  {requiredLabel(t("fields.email"))}
                </label>
                <input
                  id="email" name="email" type="email" autoComplete="email" required
                  aria-required="true" value={formData.email}
                  onChange={updateField("email")} className={fieldClass("email")}
                  placeholder={t("placeholders.email")} {...ariaProps("email")}
                />
                {renderError("email")}
              </div>
            </div>
          )}

          {/* Paso 2: teléfono. */}
          {step === 1 && (
            <div className="space-y-2">
              <label htmlFor="phone" className="text-cyan-50 uppercase text-xs block">
                {requiredLabel(t("fields.phone"))}
              </label>
              <input
                id="phone" name="phone" maxLength="20" type="tel" autoComplete="tel"
                required aria-required="true" value={formData.phone}
                onChange={updateField("phone")}
                pattern="^\+?[\d\s()\-\.]{6,20}$"
                className={fieldClass("phone")}
                placeholder={t("placeholders.phone")} title={t("titles.phone")}
                aria-describedby={fieldErrors.phone ? "phone-error" : "phone-hint"}
                aria-invalid={fieldErrors.phone ? true : undefined}
              />
              <p id="phone-hint" className="text-cyan-400 text-xs">
                {t("titles.phone")}
              </p>
              {renderError("phone")}
            </div>
          )}

          {/* Paso 3: datos de empresa (todos opcionales) + enviar. */}
          {step === 2 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="companyName" className="text-cyan-50 uppercase text-xs block">
                    {t("fields.companyName")}
                  </label>
                  <input
                    id="companyName" name="companyName" type="text" autoComplete="organization"
                    value={formData.companyName} onChange={updateField("companyName")}
                    className={fieldClass("companyName")} placeholder={t("placeholders.companyName")}
                    {...ariaProps("companyName")}
                  />
                  {renderError("companyName")}
                </div>
                <div className="space-y-2">
                  <label htmlFor="role" className="text-cyan-50 uppercase text-xs block">
                    {t("fields.role")}
                  </label>
                  <input
                    id="role" name="role" type="text" autoComplete="organization-title"
                    value={formData.role} onChange={updateField("role")}
                    className={fieldClass("role")} placeholder={t("placeholders.role")}
                    {...ariaProps("role")}
                  />
                  {renderError("role")}
                </div>
                <div className="space-y-2">
                  <label htmlFor="companySize" className="text-cyan-50 uppercase text-xs block">
                    {t("fields.companySize")}
                  </label>
                  <select
                    id="companySize" name="companySize" value={formData.companySize}
                    onChange={updateField("companySize")} className={fieldClass("companySize")}
                    {...ariaProps("companySize")}
                  >
                    <option value="">{t("companySizeOptions.placeholder")}</option>
                    <option value="1-10 Empleados">{t("companySizeOptions.1-10")}</option>
                    <option value="11-50 Empleados">{t("companySizeOptions.11-50")}</option>
                    <option value="51-200 Empleados">{t("companySizeOptions.51-200")}</option>
                    <option value="201-50 Empleados">{t("companySizeOptions.201-500")}</option>
                    <option value="+500">{t("companySizeOptions.500+")}</option>
                  </select>
                  {renderError("companySize")}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="website" className="text-cyan-50 uppercase text-xs block">
                  {t("fields.website")}
                </label>
                <input
                  id="website" name="website" type="text" inputMode="url" autoComplete="url"
                  value={formData.website} onChange={updateField("website")}
                  pattern="^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}(\/.*)?$"
                  title={t("titles.website")} className={fieldClass("website")}
                  placeholder={t("placeholders.website")}
                />
              </div>

              {showInvestmentField && (
                <div className="space-y-2">
                  <label htmlFor="canInvest" className="text-cyan-50 text-sm block">
                    {t.rich("investmentDescription", {
                      strong: (chunks) => <strong>{chunks}</strong>,
                    })}
                  </label>
                  <select
                    id="canInvest" name="canInvest" required aria-required="true"
                    value={formData.canInvest} onChange={updateField("canInvest")}
                    className={fieldClass("canInvest")} {...ariaProps("canInvest")}
                  >
                    <option value="">{t("investmentOptions.placeholder")}</option>
                    <option value="yes">{t("investmentOptions.yes")}</option>
                    <option value="no">{t("investmentOptions.no")}</option>
                  </select>
                  {renderError("canInvest")}
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="additionalInfo" className="text-cyan-50 uppercase text-xs block">
                  {t("fields.additionalInfo")}
                </label>
                <textarea
                  id="additionalInfo" name="additionalInfo" rows={4}
                  value={formData.additionalInfo} onChange={updateField("additionalInfo")}
                  className={fieldClass("additionalInfo")} placeholder={t("placeholders.additionalInfo")}
                />
              </div>
            </>
          )}

          {/* Navegación entre pasos. */}
          <div className="pt-2 flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="flex-none px-5 py-3 rounded-md border border-cyan-700/50 text-cyan-200 hover:bg-cyan-900/40 transition-colors font-semibold"
              >
                {t("multistep.back")}
              </button>
            )}
            {isLast ? (
              <button
                key="submit-btn"
                id="botónEnviar"
                type="button"
                onClick={submitForm}
                disabled={isLoading}
                aria-busy={isLoading}
                className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner loading-sm mr-2" aria-hidden="true"></span>
                    {t("sending")}
                  </>
                ) : (
                  t("submit")
                )}
              </button>
            ) : (
              <button
                key="next-btn"
                type="button"
                onClick={goNext}
                className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 font-semibold"
              >
                {t("multistep.next")}
              </button>
            )}
          </div>

          <p className="text-cyan-400 text-xs text-center">{t("trustLine")}</p>
        </form>
      </div>
    </div>
  );
};

export default ClientForm;
