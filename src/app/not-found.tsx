import Link from "next/link";
import Button from "@/components/ui/Button";
import { FiArrowLeft, FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center px-4 py-32 text-center overflow-hidden gradient-hero">
      {/* Background blobs */}
      <div aria-hidden="true" className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/15 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-lg">
        {/* 404 number */}
        <p className="text-[120px] sm:text-[160px] font-black leading-none gradient-brand-text select-none mb-4">
          404
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
          Page Not Found
        </h1>
        <p className="text-base text-text-secondary leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <Button size="lg">
              <FiHome className="w-4 h-4 mr-2" aria-hidden="true" />
              Go Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary" size="lg">
              Contact Me
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
