import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center sm:px-16 lg:px-24">
          {/* Background pattern */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <svg
              className="h-full w-full"
              viewBox="0 0 1024 1024"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="512"
                cy="512"
                r="512"
                fill="url(#radial)"
              />
              <defs>
                <radialGradient
                  id="radial"
                  cx="0"
                  cy="0"
                  r="1"
                  gradientUnits="userSpaceOnUse"
                  gradientTransform="translate(512 512) scale(512)"
                >
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Kelajagingizga sarmoya qiling
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80 text-pretty">
            Bugun o&apos;rganishni boshlang va ertaga imkoniyatlar dunyosiga qadam
            qo&apos;ying. Professional kurslarimiz sizni muvaffaqiyatga olib boradi.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button
                size="xl"
                className="bg-white text-primary hover:bg-white/90 group"
              >
                Bepul ro&apos;yxatdan o&apos;ting
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button
                size="xl"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                Kurslarni ko&apos;ring
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
