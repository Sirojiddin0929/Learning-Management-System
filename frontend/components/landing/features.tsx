import {
  Video,
  FileText,
  MessageSquare,
  Award,
  Clock,
  Shield,
} from "lucide-react";

const features = [
  {
    name: "Video darslar",
    description:
      "Yuqori sifatli video darslar bilan istalgan joyda va vaqtda o'rganing.",
    icon: Video,
  },
  {
    name: "Amaliy vazifalar",
    description:
      "Har bir darsdan keyin amaliy vazifalarni bajarib, bilimingizni mustahkamlang.",
    icon: FileText,
  },
  {
    name: "Mentor yordami",
    description:
      "Savollaringizga professional mentorlardan tezkor javob oling.",
    icon: MessageSquare,
  },
  {
    name: "Sertifikat",
    description:
      "Kursni tugatganingizdan so'ng rasmiy sertifikat bilan taqdirlanasiz.",
    icon: Award,
  },
  {
    name: "Umrbod kirish",
    description:
      "Bir marta sotib oling, umrbod foydalaning. Yangilangan darslarni ham ko'ring.",
    icon: Clock,
  },
  {
    name: "Xavfsiz to'lov",
    description:
      "Payme va Click orqali xavfsiz to'lov qiling.",
    icon: Shield,
  },
];

export function Features() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Nima uchun bizni tanlashadi?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Platformamiz sizga eng qulay va samarali ta&apos;lim olish imkoniyatini
            beradi.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="group relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {feature.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
