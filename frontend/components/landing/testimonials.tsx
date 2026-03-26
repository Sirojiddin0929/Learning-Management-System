import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sardor Tursunov",
    role: "Frontend Developer",
    company: "EPAM Systems",
    content:
      "Bu platformadagi React kursi menga IT sohasida ish topishga yordam berdi. Mentorlar juda professional va darslar tushunarli.",
    rating: 5,
  },
  {
    name: "Madina Karimova",
    role: "UI/UX Designer",
    company: "Freelancer",
    content:
      "Dizayn kurslarini tugatganimdan keyin freelance ishlarimdan oyiga 2000$ daromad olaman. Juda minnatdorman!",
    rating: 5,
  },
  {
    name: "Bekzod Alimov",
    role: "Full Stack Developer",
    company: "Click",
    content:
      "Node.js va React kurslarini o'qib, O'zbekistonning yetakchi kompaniyalaridan birida ish topdim. Tavsiya qilaman!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            O&apos;quvchilarimiz fikrlari
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Minglab o&apos;quvchilarimiz muvaffaqiyatga erishdi
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="relative p-6 transition-all hover:border-primary/50"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {testimonial.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} - {testimonial.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
