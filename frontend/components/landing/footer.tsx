import Link from "next/link";
import { GraduationCap } from "lucide-react";

const navigation = {
  platform: [
    { name: "Kurslar", href: "/courses" },
    { name: "Mentorlar", href: "/mentors" },
    { name: "Narxlar", href: "/pricing" },
    { name: "Kategoriyalar", href: "/categories" },
  ],
  support: [
    { name: "Yordam markazi", href: "/help" },
    { name: "Bog'lanish", href: "/contact" },
    { name: "FAQ", href: "/faq" },
  ],
  company: [
    { name: "Biz haqimizda", href: "/about" },
    { name: "Vakansiyalar", href: "/careers" },
    { name: "Blog", href: "/blog" },
  ],
  legal: [
    { name: "Maxfiylik siyosati", href: "/privacy" },
    { name: "Foydalanish shartlari", href: "/terms" },
  ],
  social: [
    { name: "Telegram", href: "https://t.me/eduplatform" },
    { name: "Instagram", href: "https://instagram.com/eduplatform" },
    { name: "YouTube", href: "https://youtube.com/eduplatform" },
    { name: "LinkedIn", href: "https://linkedin.com/company/eduplatform" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">
                EduPlatform
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              O&apos;zbekistonning eng yaxshi online ta&apos;lim platformasi. Professional
              mentorlar bilan sifatli ta&apos;lim oling.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Platforma
                </h3>
                <ul className="mt-4 space-y-3">
                  {navigation.platform.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-foreground">
                  Yordam
                </h3>
                <ul className="mt-4 space-y-3">
                  {navigation.support.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Kompaniya
                </h3>
                <ul className="mt-4 space-y-3">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-foreground">
                  Ijtimoiy tarmoqlar
                </h3>
                <ul className="mt-4 space-y-3">
                  {navigation.social.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} EduPlatform. Barcha huquqlar
              himoyalangan.
            </p>
            <div className="flex gap-6">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
