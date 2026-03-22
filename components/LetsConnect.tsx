"use client";

import { useState } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export function LetsConnect() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <section className="relative z-20 bg-transparent py-24 px-8 md:px-24 mb-12">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-neutral-900 dark:text-white">
          Let's Connect
        </h2>
        <p className="text-xl text-neutral-600 dark:text-gray-400 font-light mb-16">
          Have a project in mind or just want to say hi? Send me a message!
        </p>

        <form onSubmit={handleSubmit} className="w-full space-y-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="text-sm font-medium tracking-wide text-neutral-700 dark:text-gray-300 ml-1">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className={cn(
                  "w-full px-6 py-4 rounded-2xl outline-none transition-all duration-300",
                  "bg-black/5 dark:bg-white/5 border border-neutral-300 dark:border-white/10",
                  "text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-gray-500",
                  "focus:border-neutral-500 dark:focus:border-white/30 focus:bg-black/10 dark:focus:bg-white/10",
                  "focus:shadow-[0_0_30px_rgba(0,0,0,0.05)] dark:focus:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                )}
                placeholder="John Doe"
              />
            </div>
            
            <div className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-sm font-medium tracking-wide text-neutral-700 dark:text-gray-300 ml-1">
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={cn(
                  "w-full px-6 py-4 rounded-2xl outline-none transition-all duration-300",
                  "bg-black/5 dark:bg-white/5 border border-neutral-300 dark:border-white/10",
                  "text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-gray-500",
                  "focus:border-neutral-500 dark:focus:border-white/30 focus:bg-black/10 dark:focus:bg-white/10",
                  "focus:shadow-[0_0_30px_rgba(0,0,0,0.05)] dark:focus:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
                )}
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="message" className="text-sm font-medium tracking-wide text-neutral-700 dark:text-gray-300 ml-1">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className={cn(
                "w-full px-6 py-4 rounded-2xl outline-none transition-all duration-300 resize-none",
                "bg-black/5 dark:bg-white/5 border border-neutral-300 dark:border-white/10",
                "text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-gray-500",
                "focus:border-neutral-500 dark:focus:border-white/30 focus:bg-black/10 dark:focus:bg-white/10",
                "focus:shadow-[0_0_30px_rgba(0,0,0,0.05)] dark:focus:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
              )}
              placeholder="Tell me about your amazing idea..."
            />
          </div>

          <div className="pt-4 flex justify-center md:justify-start">
            <button
              type="submit"
              disabled={status === "submitting" || status === "success"}
              className={cn(
                "w-full md:w-auto px-10 py-4 rounded-2xl font-semibold tracking-wide transition-all duration-300",
                "text-white bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-gray-200",
                "shadow-lg hover:shadow-xl hover:-translate-y-1",
                "disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              )}
            >
              {status === "idle" && "Send Message"}
              {status === "submitting" && "Sending..."}
              {status === "success" && "Message Sent!"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
