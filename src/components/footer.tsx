import { Code2, Link, AtSign, Mail } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com", icon: Code2 },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Link },
  { label: "Twitter", href: "https://twitter.com", icon: AtSign },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="flex flex-col items-center gap-8">
          <nav className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent-primary hover:border-accent-primary transition-colors"
                  aria-label={social.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-accent-primary to-transparent" />

          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Software Engineer Portfolio. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
