import Link from "next/link";
import Button from "@/components/ui/Button";
import { FiArrowRight, FiMail } from "react-icons/fi";

export default function CTASection() {
  return (
    <section aria-label="Call to action" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-950/80 via-surface-800/80 to-surface-900/80 p-10 sm:p-16 text-center">
          {/* Background glow blobs */}
          <div aria-hidden="true" className="absolute -top-20 -left-20 w-72 h-72 bg-brand-600/20 rounded-full blur-[80px]" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-20 w-96 h-96 bg-accent-500/15 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Ready to get started?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-5">
              Let&apos;s Build Something
              <span className="gradient-brand-text"> Exceptional</span>
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed mb-8">
              Whether you have a detailed brief or just an idea, I&apos;d love to
              hear about your project and explore how we can work together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/hire">
                <Button size="lg">
                  Start a Project
                  <FiArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Button>
              </Link>
              <a href="mailto:hello@mcodev.co.uk">
                <Button variant="secondary" size="lg">
                  <FiMail className="w-4 h-4 mr-2" aria-hidden="true" />
                  hello@mcodev.co.uk
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
