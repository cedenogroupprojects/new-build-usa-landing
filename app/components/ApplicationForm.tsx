"use client";

import { useState } from "react";
import { getSupabaseClient } from "@/lib/supabase";

interface ApplicationData {
  name: string;
  email: string;
  market: string;
  team_size: string;
  why_partner: string;
}

const initialForm: ApplicationData = {
  name: "",
  email: "",
  market: "",
  team_size: "",
  why_partner: "",
};

export default function ApplicationForm() {
  const [form, setForm] = useState<ApplicationData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const db = getSupabaseClient() as any;
    const { error: dbError } = await db
      .from("new_build_usa_applications")
      .insert([form]);

    if (dbError) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
      return;
    }

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="text-center py-16 px-6">
        <div className="inline-block border border-[#8B2D14] px-2 py-1 text-[#D4C9B5] text-xs font-inter uppercase tracking-widest mb-6">
          Received
        </div>
        <h3 className="font-bebas text-4xl md:text-5xl text-off-white mb-4">
          Application Received
        </h3>
        <p className="text-[#F0EDE8]/70 font-inter text-lg max-w-md mx-auto">
          We&apos;ll be in touch soon. In the meantime, raise the standard in
          your market.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-widest text-[#F0EDE8]/50 mb-2 font-inter">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Jane Smith"
            className="w-full bg-[#141414] border border-[#F0EDE8]/10 text-[#F0EDE8] px-4 py-3 focus:outline-none focus:border-[#8B2D14] transition-colors font-inter placeholder:text-[#F0EDE8]/20"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-[#F0EDE8]/50 mb-2 font-inter">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="jane@yourbrokerage.com"
            className="w-full bg-[#141414] border border-[#F0EDE8]/10 text-[#F0EDE8] px-4 py-3 focus:outline-none focus:border-[#8B2D14] transition-colors font-inter placeholder:text-[#F0EDE8]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-widest text-[#F0EDE8]/50 mb-2 font-inter">
            Market / City *
          </label>
          <input
            type="text"
            name="market"
            required
            value={form.market}
            onChange={handleChange}
            placeholder="Phoenix, AZ"
            className="w-full bg-[#141414] border border-[#F0EDE8]/10 text-[#F0EDE8] px-4 py-3 focus:outline-none focus:border-[#8B2D14] transition-colors font-inter placeholder:text-[#F0EDE8]/20"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-[#F0EDE8]/50 mb-2 font-inter">
            Team Size *
          </label>
          <select
            name="team_size"
            required
            value={form.team_size}
            onChange={handleChange}
            className="w-full bg-[#141414] border border-[#F0EDE8]/10 text-[#F0EDE8] px-4 py-3 focus:outline-none focus:border-[#8B2D14] transition-colors font-inter appearance-none cursor-pointer"
          >
            <option value="" disabled>
              Select team size
            </option>
            <option value="Solo">Solo</option>
            <option value="2-5">2–5</option>
            <option value="6-15">6–15</option>
            <option value="16+">16+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-[#F0EDE8]/50 mb-2 font-inter">
          Why do you want to partner? *
        </label>
        <textarea
          name="why_partner"
          required
          value={form.why_partner}
          onChange={handleChange}
          rows={5}
          placeholder="Tell us about your market, your goals, and why new construction..."
          className="w-full bg-[#141414] border border-[#F0EDE8]/10 text-[#F0EDE8] px-4 py-3 focus:outline-none focus:border-[#8B2D14] transition-colors font-inter resize-none placeholder:text-[#F0EDE8]/20"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm font-inter">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#8B2D14] text-[#F0EDE8] font-bebas text-xl tracking-widest py-4 hover:bg-[#A8351A] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting..." : "Submit My Application"}
      </button>
    </form>
  );
}
