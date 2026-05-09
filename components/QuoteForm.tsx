"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, MessageCircle, CheckCircle2, Loader2 } from "lucide-react";
import { serviceNames } from "@/lib/services";
import { buildWhatsAppFromForm } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z
    .string()
    .min(10, "Enter a valid 10-digit mobile number")
    .max(15),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  quantity: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface QuoteFormProps {
  preselect?: string;
  compact?: boolean;
}

export function QuoteForm({ preselect, compact = false }: QuoteFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: preselect || "" },
  });

  const formValues = watch();

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setWaUrl(buildWhatsAppFromForm({
          name: data.name,
          phone: data.phone,
          service: data.service,
          quantity: data.quantity || "",
          message: data.message || "",
        }));
        setSuccess(true);
        reset();
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12 space-y-4">
        <CheckCircle2 className="text-green-500 mx-auto" size={48} />
        <h3 className="font-serif text-2xl font-semibold text-brand">
          Quote Request Received!
        </h3>
        <p className="text-brand/60 max-w-sm mx-auto">
          We&apos;ll call you back within 30 minutes during business hours. You
          can also send us a WhatsApp message right now.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={18} />
            Send on WhatsApp Too
          </a>
          <button
            onClick={() => setSuccess(false)}
            className="inline-flex items-center justify-center gap-2 bg-muted text-brand font-semibold px-6 py-3 rounded-xl hover:bg-border transition-colors"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-brand mb-1.5"
          >
            Your Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Rahul Sharma"
            {...register("name")}
            className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-brand mb-1.5"
          >
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="98XXXXXXXX"
            {...register("phone")}
            className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-brand mb-1.5"
          >
            Email{" "}
            <span className="text-brand/40 font-normal">(optional)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Service */}
        <div>
          <label
            htmlFor="service"
            className="block text-sm font-medium text-brand mb-1.5"
          >
            Service Required <span className="text-red-500">*</span>
          </label>
          <select
            id="service"
            {...register("service")}
            className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white appearance-none cursor-pointer"
          >
            <option value="">Select a service…</option>
            {serviceNames.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>
          )}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label
          htmlFor="quantity"
          className="block text-sm font-medium text-brand mb-1.5"
        >
          Quantity / Size{" "}
          <span className="text-brand/40 font-normal">(optional)</span>
        </label>
        <input
          id="quantity"
          type="text"
          placeholder='e.g. "500 pcs", "4×8 ft", "100 visiting cards"'
          {...register("quantity")}
          className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-brand mb-1.5"
        >
          Additional Details{" "}
          <span className="text-brand/40 font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={compact ? 3 : 4}
          placeholder="Describe your requirements, preferred colors, deadline, or any special instructions…"
          {...register("message")}
          className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white resize-none"
        />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-light transition-colors disabled:opacity-60 shadow-gold"
        >
          {submitting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
          {submitting ? "Sending…" : "Send Quote Request"}
        </button>
        <a
          href={buildWhatsAppFromForm({
            name: formValues.name || "",
            phone: formValues.phone || "",
            service: formValues.service || "",
            quantity: formValues.quantity || "",
            message: formValues.message || "",
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3.5 rounded-xl hover:opacity-90 transition-opacity sm:w-auto"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
      <p className="text-xs text-brand/40 text-center">
        We respond within 30 minutes · GST invoice provided · No spam
      </p>
    </form>
  );
}
