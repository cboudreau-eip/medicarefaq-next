"use client";

/**
 * ZipFormModal — Modal popup for ZIP code entry that redirects to demographics app.
 *
 * Usage (ReactNode trigger):
 *   <ZipFormModal
 *     coverageType="ms"
 *     trigger={<button className="...">Compare Plans</button>}
 *   />
 *
 * Usage (convenience props — renders a <button> automatically):
 *   <ZipFormModal
 *     coverageType="ms"
 *     triggerLabel="Compare Plans"
 *     triggerClassName="inline-flex items-center gap-2 bg-teal-500 text-white ..."
 *   />
 *
 * Analytics: fires zip_modal_open on trigger click and zip_submitted on form submit.
 */

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type FormEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Loader2, Phone, X, Shield, Star, MapPin, CheckCircle2 } from "lucide-react";
import {
  redirectToDemographics,
  type CoverageType,
} from "@/lib/demographics-redirect";
import {
  trackZipModalOpen,
  trackZipSubmitted,
  trackPhoneClick,
} from "@/lib/analytics";
import { beginZip } from "@/lib/heatmap/zip-client";
import { captureEvent } from "@/lib/posthog/client";

interface ZipFormModalProps {
  /** Coverage type: 'ma' | 'ms' | 'pdp' | 'me' | 'fe' */
  coverageType: CoverageType;
  /**
   * ReactNode trigger element. Clicking it opens the modal.
   * Use either `trigger` OR `triggerLabel`+`triggerClassName` — not both.
   */
  trigger?: ReactNode;
  /**
   * Convenience: label text for an auto-rendered <button> trigger.
   * Requires `triggerClassName` to style it.
   */
  triggerLabel?: string;
  /**
   * Convenience: className string for the auto-rendered <button> trigger.
   */
  triggerClassName?: string;
  /**
   * Optional id attribute for the auto-rendered <button> trigger (e.g. "get-started-nav").
   * Useful for GTM click tracking.
   */
  triggerId?: string;
  trackingId?: string;
  /** Modal headline */
  title?: string;
  /** Modal subtitle / context line */
  subtitle?: string;
  /** Button label inside the modal */
  buttonLabel?: string;
  /** Phone number for the "or call" CTA */
  phoneNumber?: string;
  /**
   * Optional page section identifier for analytics (e.g. "hero", "cta_banner", "sidebar").
   * Passed as `page_section` in all dataLayer events fired by this component.
   */
  pageSection?: string;
  /** PostHog `organic_cta_clicked` cta_name sent when this trigger opens the modal. */
  ctaName?: string;
}

type ZipStatus = "idle" | "validating" | "valid" | "invalid";

export default function ZipFormModal({
  coverageType,
  trigger,
  triggerLabel,
  triggerClassName,
  triggerId,
  trackingId,
  title = "Compare Medicare Plans",
  subtitle = "Enter your ZIP code to see rates from top carriers in your area — free, no obligation.",
  buttonLabel = "Compare Plans",
  phoneNumber = "(888) 335-8996",
  pageSection,
  ctaName,
}: ZipFormModalProps) {
  const [open, setOpen] = useState(false);
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [zipStatus, setZipStatus] = useState<ZipStatus>("idle");
  const [cityState, setCityState] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const record = useRef<ReturnType<typeof beginZip>>(undefined);
  const popupSource = useRef("");
  const revision = useRef(0);
  const sent = useRef(false);
  useEffect(() => () => {
    revision.current++;
    if (debounceRef.current) clearTimeout(debounceRef.current);
  }, []);

  // Derive the label to use in analytics from whichever trigger variant is used
  const resolvedTriggerLabel = triggerLabel ?? (typeof trigger === "string" ? trigger : "");

  // Focus the input when modal opens
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  // ZIP lookup via internal API route (server-side proxy to avoid CORS)
  const lookupZip = useCallback(async (value: string, version: number) => {
    if (value.length !== 5) {
      setZipStatus("idle");
      setCityState("");
      return;
    }
    setZipStatus("validating");
    setCityState("");
    setError("");
    try {
      const res = await fetch(`/api/validate-zip/?zip=${value}`);
      const data = await res.json();
      if (version !== revision.current) return;
      if (!res.ok || typeof data.valid !== "boolean") throw new Error("ZIP lookup unavailable");
      if (data.valid) {
        record.current?.("valid");
        setCityState(data.city && data.state ? `${data.city}, ${data.state}` : "");
        setZipStatus("valid");
        setError("");
      } else {
        record.current?.("invalid");
        setZipStatus("invalid");
        setError("ZIP code not found. Please check and try again.");
      }
    } catch {
      if (version !== revision.current) return;
      // Network error — fail closed: mark invalid so bad ZIPs can't slip through
      setZipStatus("invalid");
      setError("Unable to validate ZIP. Please try again.");
    }
  }, []);

  // Debounce ZIP lookup — fires 400ms after user stops typing
  function handleZipChange(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 5);
    const version = ++revision.current;
    if (digits) record.current?.("started");
    setZip(digits);
    setError("");
    if (digits.length < 5) {
      setZipStatus("idle");
      setCityState("");
      if (debounceRef.current) clearTimeout(debounceRef.current);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setZipStatus("validating");
    setCityState("");
    debounceRef.current = setTimeout(() => lookupZip(digits, version), 400);
  }

  function handleOpen(e: React.MouseEvent<HTMLSpanElement>) {
    const child = e.currentTarget.firstElementChild;
    const source = trackingId || triggerId || child?.id || ctaName ||
      [pageSection, resolvedTriggerLabel || child?.textContent?.trim()].filter(Boolean).join(":");
    record.current = beginZip(source);
    // Keep the opening placement on this modal instance even across re-renders.
    popupSource.current = source.toLowerCase().replace(/[^a-z0-9_.:-]+/g, "-").slice(0,160) || "zip-modal";
    setOpen(true);
    trackZipModalOpen({
      coverage_type: coverageType,
      button_label: resolvedTriggerLabel,
      page_section: pageSection,
    });
    if (ctaName) {
      captureEvent("organic_cta_clicked", {
        cta_name: ctaName,
        click_id: e.currentTarget.firstElementChild?.id ?? "",
      });
    }
    captureEvent("zip_popup_opened", { zip_button_id: popupSource.current });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setError("Please enter a valid 5-digit ZIP code.");
      return;
    }
    if (zipStatus === "invalid") {
      setError("Please enter a valid US ZIP code.");
      return;
    }
    if (zipStatus !== "valid" || sent.current) {
      // Still checking — wait for result
      return;
    }
    setError("");
    sent.current = true;
    record.current?.("compare");
    setSubmitting(true);
    trackZipSubmitted({
      coverage_type: coverageType,
      zip_code: zip,
      page_section: pageSection,
    });
    captureEvent("zip_code_submitted", { funnel_name: "organic_site", form_name: "zipcode-form", zip_button_id: popupSource.current });
    captureEvent("form_submitted", {
      funnel_name: "medicare_lead_funnel",
      funnel_step: "step_1_zip",
      form_name: "zipcode-form",
    });
    redirectToDemographics(zip, coverageType);
  }

  function handleClose() {
    revision.current++;
    record.current = undefined;
    sent.current = false;
    setOpen(false);
    setZip("");
    setError("");
    setSubmitting(false);
    setZipStatus("idle");
    setCityState("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
  }

  // Build the rendered trigger element
  const triggerElement =
    trigger != null ? (
      trigger
    ) : (
      <button type="button" id={triggerId} data-track-button={trackingId} data-cta-name={ctaName} className={triggerClassName ?? ""}>
        {triggerLabel}
      </button>
    );

  const isSubmitDisabled =
    submitting ||
    zipStatus !== "valid" ||
    zip.length !== 5;

  return (
    <>
      {/* Trigger — wraps the provided element */}
      <span onClick={handleOpen} data-track-button={trigger != null ? trackingId : undefined} className="cursor-pointer">
        {triggerElement}
      </span>

      {/* Modal overlay + dialog — rendered via portal to escape stacking contexts */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

            {/* Dialog */}
            <div
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200"
              role="dialog"
              aria-modal="true"
              aria-labelledby="zip-modal-title"
            >
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors z-10"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Top accent bar */}
              <div className="h-1.5 bg-gradient-to-r from-[#0D9488] via-[#3B82F6] to-[#0D9488]" />

              {/* Content */}
              <div className="px-8 pt-8 pb-6">
                {/* Icon */}
                <div className="w-12 h-12 bg-[#0D9488]/10 rounded-xl flex items-center justify-center mb-5">
                  <Shield className="w-6 h-6 text-[#0D9488]" />
                </div>

                <h2
                  id="zip-modal-title"
                  className="text-2xl font-bold text-slate-900 mb-2"
                  style={{ fontFamily: "'Merriweather', serif" }}
                >
                  {title}
                </h2>
                <p className="text-slate-500 text-[15px] leading-relaxed mb-6">
                  {subtitle}
                </p>

                {/* Form */}
                <form id="zipcode-form" onSubmit={handleSubmit} className="mb-5">
                  <div
                    className={`flex items-center rounded-xl border-2 transition-colors overflow-hidden ${
                      zipStatus === "invalid"
                        ? "border-red-400"
                        : zipStatus === "valid"
                        ? "border-[#0D9488]"
                        : "border-slate-200 focus-within:border-[#0D9488]"
                    }`}
                  >
                    {/* Input wrapper — relative so the icon can be absolutely positioned inside */}
                    <div className="relative flex-1">
                      <input
                        ref={inputRef}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{5}"
                        maxLength={5}
                        autoComplete="one-time-code"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        value={zip}
                        onChange={(e) => handleZipChange(e.target.value)}
                        placeholder="ZIP Code"
                        className={`w-full px-4 py-3.5 text-base font-medium text-slate-900 placeholder:text-slate-400 border-none outline-none bg-transparent ${
                          zipStatus === "validating" || zipStatus === "valid" ? "pr-8" : ""
                        }`}
                        required
                      />
                      {/* Status icon — absolutely positioned so it never affects layout */}
                      {zipStatus === "validating" && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                          <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
                        </span>
                      )}
                      {zipStatus === "valid" && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                        </span>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitDisabled}
                      className="inline-flex items-center gap-2 bg-[#0D9488] hover:bg-[#0B7C72] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-4 py-3.5 text-[14px] transition-colors whitespace-nowrap mr-1 rounded-lg"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                      {buttonLabel}
                    </button>
                  </div>

                  {/* City/state confirmation */}
                  {zipStatus === "valid" && cityState && (
                    <p className="mt-2 text-sm text-[#0D9488] font-medium flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      {cityState}
                    </p>
                  )}

                  {/* Error message */}
                  {error && (
                    <p className="mt-2 text-sm text-red-500 font-medium">
                      {error}
                    </p>
                  )}
                </form>

                {/* Divider with "or" */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1 h-px bg-slate-200" />
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    or
                  </span>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>

                {/* Phone CTA */}
                <a
                  href={`tel:${phoneNumber.replace(/\D/g, "")}`}
                  onClick={() => {
                    record.current?.("phone");
                    trackPhoneClick({
                      phone_number: phoneNumber,
                      page_section: "zip_modal",
                    });
                  }}
                  className="flex items-center justify-center gap-2.5 w-full py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors font-semibold text-[15px]"
                >
                  <Phone className="w-4 h-4 text-[#0D9488]" />
                  Call {phoneNumber}
                </a>
              </div>

              {/* Trust footer */}
              <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-5 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  BBB A+ Rated
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3 h-3 text-[#0D9488]" />
                  Licensed in All 50 States
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
