"use client";

import type { FormEvent } from "react";
import { Mail, MapPin, Send, Code2, Link, AtSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ScrollReveal from "@/components/motion/scroll-reveal";

const socialLinks = [
  { label: "GitHub", href: "https://github.com", icon: Code2 },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Link },
  { label: "Twitter", href: "https://twitter.com", icon: AtSign },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
];

export default function Contact() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Get In Touch
            </h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Have a project in mind? Let&apos;s work together to build
              something great.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-border bg-card p-8"
            >
              <div>
                <Input
                  placeholder="Your Name"
                  className="bg-background border-border focus-visible:ring-accent-primary"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  className="bg-background border-border focus-visible:ring-accent-primary"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  rows={5}
                  className="bg-background border-border focus-visible:ring-accent-primary resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-full bg-accent-primary text-primary-foreground hover:bg-accent-primary/90"
              >
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex flex-col justify-center gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10">
                    <Mail className="h-5 w-5 text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href="mailto:hello@example.com"
                      className="font-medium hover:text-accent-primary transition-colors"
                    >
                      hello@example.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/10">
                    <MapPin className="h-5 w-5 text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">Remote / Indonesia</p>
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-accent-primary via-accent-secondary to-transparent" />

              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Follow me on social media
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-accent-primary hover:border-accent-primary transition-all"
                        aria-label={social.label}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
