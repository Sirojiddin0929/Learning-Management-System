import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Users, BookOpen, Award } from "lucide-react";

export function Hero() {
  const stats = [
    { label: "Faol o'quvchilar", value: "10,000+", icon: Users },
    { label: "Video darslar", value: "500+", icon: BookOpen },
    { label: "Sertifikatlar", value: "5,000+", icon: Award },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6">
            Yangi kurslar qo&apos;shildi
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
            Kelajakni{" "}
            <span className="text-primary">bugun</span>{" "}
            quring
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            O&apos;zbekistonning eng yaxshi mentorlaridan professional kurslar.
            Dasturlash, dizayn, marketing va boshqa ko&apos;plab yo&apos;nalishlar bo&apos;yicha
            bilimingizni oshiring.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/courses">
              <Button size="xl" className="group">
                Kurslarni ko&apos;rish
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="xl" variant="outline" className="group">
                <Play className="mr-2 h-4 w-4" />
                Qanday ishlaydi?
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-20 max-w-4xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured brands */}
        <div className="mx-auto mt-20 max-w-5xl">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Bizning o&apos;quvchilar ishlaydi
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
            {["Google", "Meta", "Amazon", "Microsoft", "Yandex"].map((brand) => (
              <span
                key={brand}
                className="text-xl font-semibold text-muted-foreground"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
