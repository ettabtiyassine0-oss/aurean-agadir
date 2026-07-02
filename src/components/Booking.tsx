"use client";

import { useState, FormEvent } from "react";
import Reveal from "./Reveal";
import { bookingPromises, rooms } from "@/lib/content";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function Booking() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section
      id="booking"
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        background:
          "linear-gradient(135deg, #0E3A5F 0%, #0a2d50 60%, #0E3A5F 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="wc-blob"
          style={{
            width: 900,
            height: 700,
            background: "#1B6CA8",
            top: -200,
            right: -300,
            filter: "blur(150px)",
            opacity: 0.06,
          }}
        />
        <div
          className="wc-blob"
          style={{
            width: 700,
            height: 900,
            background: "#4ECDC4",
            bottom: -200,
            left: -200,
            filter: "blur(150px)",
            opacity: 0.04,
          }}
        />
        <svg
          className="absolute top-1/2 right-[8%] -translate-y-1/2 opacity-[0.03] w-[400px] h-[400px]"
          viewBox="0 0 400 400"
        >
          <circle cx="200" cy="200" r="180" stroke="white" strokeWidth="1" fill="none" />
          <polygon points="200,20 380,380 20,380" stroke="white" strokeWidth="0.5" fill="none" />
          <polygon points="200,380 20,20 380,20" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="200" cy="200" r="120" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="200" cy="200" r="60" stroke="white" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-14 relative z-[2]">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <Reveal direction="left">
            <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
              Begin Your Journey
            </p>
            <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-white mb-7">
              Reserve Your
              <br />
              Moment of <em className="italic text-ocean">Serenity</em>
            </h2>
            <p className="text-[15px] leading-[1.85] text-white/65 max-w-[560px] font-light">
              Every stay at Azurean is shaped around you. Share your dates and
              we will craft a bespoke experience worthy of the journey.
            </p>

            <div className="mt-10 flex flex-col gap-5">
              {bookingPromises.map((promise) => (
                <div key={promise} className="flex items-center gap-4 text-white/65 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-turquoise flex-shrink-0" />
                  <span>{promise}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="bg-white/[0.06] backdrop-blur-2xl border border-white/10 rounded-[28px] p-8 md:p-12">
              <div className="font-display text-[28px] font-light text-white mb-9 tracking-[-0.01em]">
                Plan Your Escape
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Arrival">
                    <input
                      type="date"
                      name="arrival"
                      required
                      className="form-input"
                    />
                  </Field>
                  <Field label="Departure">
                    <input
                      type="date"
                      name="departure"
                      required
                      className="form-input"
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Guests">
                    <select name="guests" className="form-input" defaultValue="2">
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4+">4+ Guests</option>
                    </select>
                  </Field>
                  <Field label="Suite Preference">
                    <select name="suite" className="form-input" defaultValue="">
                      <option value="">Any Accommodation</option>
                      {rooms.map((r) => (
                        <option key={r.id} value={r.name}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Full Name">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="form-input"
                  />
                </Field>

                <Field label="Email Address">
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="form-input"
                  />
                </Field>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-[18px] rounded-xl text-white text-[11px] tracking-[0.25em] uppercase font-light mt-2 transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(232,149,109,0.35)] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                  style={{
                    background:
                      status === "success"
                        ? "linear-gradient(135deg, #4ECDC4, #1B6CA8)"
                        : "linear-gradient(135deg, #E8956D 0%, #C4694A 100%)",
                  }}
                >
                  {status === "submitting" && "Checking Availability..."}
                  {status === "success" && "✓ Request Sent — We'll be in touch shortly"}
                  {(status === "idle" || status === "error") && "Check Availability →"}
                </button>

                {status === "error" && (
                  <p className="text-sunset text-xs text-center -mt-2" role="alert">
                    {errorMessage}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          padding: 14px 18px;
          color: white;
          font-family: var(--font-body), sans-serif;
          font-size: 14px;
          font-weight: 300;
          outline: none;
          transition: all 0.3s;
          -webkit-appearance: none;
        }
        .form-input:focus {
          border-color: #4ecdc4;
          background: rgba(78, 205, 196, 0.06);
          box-shadow: 0 0 0 3px rgba(78, 205, 196, 0.1);
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[9px] tracking-[0.25em] uppercase text-white/45 mb-2.5 font-light">
        {label}
      </label>
      {children}
    </div>
  );
}
