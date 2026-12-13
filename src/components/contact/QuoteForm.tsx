"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight, RotateCcw, ChevronDown } from "lucide-react";
import { ALL_TEN_SERVICES } from "@/data/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  company: z.string().trim().optional(),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a reachable phone or WhatsApp number.")
    .max(20, "Phone number appears too long."),
  service: z.string().min(1, "Please select a printing or visual service."),
  quantity: z.string().trim().optional(),
  artworkStatus: z.enum(["ready", "needs-design", "unsure"]),
  details: z
    .string()
    .trim()
    .min(12, "Please share a brief description of your project (at least 12 characters)."),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

const SERVICE_OPTIONS: string[] = [
  ...ALL_TEN_SERVICES,
  "Graphic Design",
  "Pre-Press",
  "Business printing",
  "Packaging",
  "Signage",
];

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") ?? "";

  const [submittedData, setSubmittedData] = useState<QuoteFormValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      service: initialServiceParam || ALL_TEN_SERVICES[0],
      quantity: "",
      artworkStatus: "ready",
      details: "",
    },
  });

  useEffect(() => {
    if (initialServiceParam) {
      setValue("service", initialServiceParam);
    }
  }, [initialServiceParam, setValue]);

  const onSubmit = async (data: QuoteFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    setSubmittedData(data);
  };

  if (submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xs border border-print-green/40 bg-pure p-5 sm:p-8 md:p-10 space-y-6 card-shadow min-w-0"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-print-green/15 text-print-green">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
            Quote Specification Prepared
          </h3>
          <p className="text-sm md:text-base text-ink-secondary leading-relaxed break-words">
            Thank you, <strong className="text-ink">{submittedData.fullName}</strong>. Your
            project brief for <strong className="text-ink">{submittedData.service}</strong> has
            been validated and structured below.
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xs border border-border bg-paper p-4 sm:p-5 text-sm">
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Service
            </dt>
            <dd className="font-medium text-ink mt-0.5 break-words">{submittedData.service}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Contact Email / Phone
            </dt>
            <dd className="font-medium text-ink mt-0.5 break-all">
              {submittedData.email} &middot; {submittedData.phone}
            </dd>
          </div>
          {submittedData.quantity ? (
            <div className="min-w-0">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Quantity / Dimensions
              </dt>
              <dd className="font-medium text-ink mt-0.5 break-words">{submittedData.quantity}</dd>
            </div>
          ) : null}
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Artwork Readiness
            </dt>
            <dd className="font-medium text-ink mt-0.5 capitalize">
              {submittedData.artworkStatus.replace("-", " ")}
            </dd>
          </div>
        </dl>

        <p className="text-xs text-ink-muted leading-relaxed">
          Note: This form currently validates and previews enquiries locally in the browser until
          Spectrum Imaging Solutions connects its verified studio email or CRM endpoint.
        </p>

        <Button
          type="button"
          variant="outline"
          className="w-full sm:w-auto"
          onClick={() => {
            setSubmittedData(null);
            reset();
          }}
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          Prepare Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xs border border-border bg-pure p-5 sm:p-7 md:p-10 space-y-6 card-shadow min-w-0"
    >
      <div className="space-y-1.5 pb-4 border-b border-border">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
          Request a Print Quote
        </h2>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Tell us what you are printing and we will prepare paper, finishing, and production
          recommendations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2 min-w-0">
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-ink">
            Full Name <span className="text-print-red">*</span>
          </label>
          <Input
            id="fullName"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p role="alert" className="text-xs font-medium text-print-red">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2 min-w-0">
          <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-ink">
            Business / Organisation
          </label>
          <Input
            id="company"
            placeholder="Optional company or studio name"
            {...register("company")}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2 min-w-0">
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-ink">
            Email Address <span className="text-print-red">*</span>
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@organisation.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p role="alert" className="text-xs font-medium text-print-red">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2 min-w-0">
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-ink">
            Phone / WhatsApp <span className="text-print-red">*</span>
          </label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 ..."
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone ? (
            <p role="alert" className="text-xs font-medium text-print-red">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2 min-w-0">
          <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-ink">
            Primary Service <span className="text-print-red">*</span>
          </label>
          <div className="relative">
            <select
              id="service"
              aria-invalid={Boolean(errors.service)}
              {...register("service")}
              className={cn(
                "flex h-12 w-full min-w-0 appearance-none rounded-sm border border-border bg-pure pl-4 pr-10 py-2 text-base sm:text-sm text-ink transition-colors focus-visible:outline-none focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink/10 cursor-pointer"
              )}
            >
              {SERVICE_OPTIONS.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
              aria-hidden="true"
            />
          </div>
          {errors.service ? (
            <p role="alert" className="text-xs font-medium text-print-red">
              {errors.service.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2 min-w-0">
          <label htmlFor="quantity" className="block text-xs font-semibold uppercase tracking-wider text-ink">
            Quantity / Size Estimate
          </label>
          <Input
            id="quantity"
            placeholder="e.g., 500 A4 brochures, 200 boxes"
            {...register("quantity")}
          />
        </div>
      </div>

      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-wider text-ink">
          Artwork Status
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "ready", label: "Print-Ready Files" },
            { value: "needs-design", label: "Need Design Help" },
            { value: "unsure", label: "Not Sure Yet" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex min-h-11 items-center gap-2.5 rounded-sm border border-border bg-paper px-3.5 py-3 text-xs font-medium text-ink cursor-pointer transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-pure has-[:checked]:ring-1 has-[:checked]:ring-ink"
            >
              <input
                type="radio"
                value={opt.value}
                {...register("artworkStatus")}
                className="accent-print-red h-4 w-4 shrink-0"
              />
              <span className="leading-snug">{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2 min-w-0">
        <label htmlFor="details" className="block text-xs font-semibold uppercase tracking-wider text-ink">
          Project Specifications &amp; Notes <span className="text-print-red">*</span>
        </label>
        <Textarea
          id="details"
          placeholder="Describe paper preference, finish (matte/gloss lamination, binding, die-cut), target timeline, or delivery notes..."
          aria-invalid={Boolean(errors.details)}
          {...register("details")}
        />
        {errors.details ? (
          <p role="alert" className="text-xs font-medium text-print-red">
            {errors.details.message}
          </p>
        ) : null}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? "Preparing Enquiry..." : "Submit Quote Enquiry"}
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Button>
        <span className="text-xs text-ink-muted">
          Studio: Spectrum House, Narayanguda, Hyderabad
        </span>
      </div>
    </form>
  );
}
