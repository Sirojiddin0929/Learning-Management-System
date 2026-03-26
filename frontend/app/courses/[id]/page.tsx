"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatPrice } from "@/lib/utils";
import {
  Star,
  Users,
  BookOpen,
  Clock,
  PlayCircle,
  FileText,
  Award,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Play,
} from "lucide-react";

const levelLabels: Record<string, string> = {
  BEGINNER: "Boshlang'ich",
  PRE_INTERMEDIATE: "O'rta boshlang'ich",
  INTERMEDIATE: "O'rta",
  UPPER_INTERMEDIATE: "Yuqori o'rta",
  ADVANCED: "Murakkab",
};

// Mock course data
const mockCourse = {
  id: "1",
  name: "React.js - Zamonaviy Frontend Dasturlash",
  about: `React.js - bu Facebook tomonidan yaratilgan eng mashhur JavaScript kutubxonasi. Bu kursda siz React.js-ni noldan professional darajagacha o'rganasiz.

Kurs davomida siz quyidagilarni o'rganasiz:
- React asoslari: Components, Props, State
- React Hooks: useState, useEffect, useContext, useReducer
- React Router bilan navigatsiya
- State management: Context API va Redux
- API bilan ishlash va data fetching
- Form handling va validation
- Performance optimization
- Real loyihalar yaratish

Kurs amaliy vazifalar va real loyihalar bilan boyitilgan.`,
  price: 500000,
  banner: "uploads/courses/39fd5bd6-b255-475a-9100-b1cc4ef5c67f.jpg",
  introVideo: "uploads/courses/2013346d-e487-425e-9d64-a503a2ecb859.mp4",
  level: "INTERMEDIATE",
  published: true,
  categoryId: 1,
  mentorId: 1,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  category: { id: 1, name: "Frontend", createdAt: new Date().toISOString() },
  mentor: {
    id: 1,
    phone: "+998901234567",
    fullName: "Abdulloh Rahimov",
    image: null,
    role: "MENTOR" as const,
    createdAt: new Date().toISOString(),
    mentorProfile: {
      id: 1,
      about: "5+ yillik tajribaga ega Full Stack dasturchi. Google va Meta sertifikatlari egasi.",
      job: "Senior Frontend Developer",
      experience: 5,
      telegram: "@abdulloh_dev",
      instagram: null,
      linkedin: "abdulloh-rahimov",
      facebook: null,
      github: "abdulloh-dev",
      website: null,
    },
  },
  averageRating: 4.8,
  _count: { sections: 12, purchasedBy: 245, ratings: 89 },
};

const mockSections = [
  {
    id: 1,
    name: "Kirish va Sozlash",
    lessons: [
      { id: "1", name: "Kursga kirish", duration: "5:30" },
      { id: "2", name: "Node.js va npm o'rnatish", duration: "12:45" },
      { id: "3", name: "VS Code sozlamalari", duration: "8:20" },
    ],
  },
  {
    id: 2,
    name: "React Asoslari",
    lessons: [
      { id: "4", name: "JSX nima?", duration: "15:10" },
      { id: "5", name: "Components yaratish", duration: "18:30" },
      { id: "6", name: "Props bilan ishlash", duration: "14:25" },
      { id: "7", name: "State va useState", duration: "22:40" },
    ],
  },
  {
    id: 3,
    name: "React Hooks",
    lessons: [
      { id: "8", name: "useEffect Hook", duration: "25:15" },
      { id: "9", name: "useContext Hook", duration: "18:50" },
      { id: "10", name: "useReducer Hook", duration: "20:30" },
      { id: "11", name: "Custom Hooks yaratish", duration: "16:45" },
    ],
  },
  {
    id: 4,
    name: "React Router",
    lessons: [
      { id: "12", name: "Router sozlash", duration: "12:20" },
      { id: "13", name: "Dynamic routes", duration: "15:35" },
      { id: "14", name: "Protected routes", duration: "18:10" },
    ],
  },
];

const mockReviews = [
  {
    id: 1,
    rate: 5,
    comment: "Juda ajoyib kurs! Mentorning tushuntirish uslubi zo'r. Tavsiya qilaman!",
    user: { fullName: "Sardor Tursunov", image: null },
    createdAt: "2 kun oldin",
  },
  {
    id: 2,
    rate: 5,
    comment: "React-ni noldan o'rgandim va hozir ishlayman. Rahmat!",
    user: { fullName: "Madina Karimova", image: null },
    createdAt: "1 hafta oldin",
  },
  {
    id: 3,
    rate: 4,
    comment: "Kurs juda yaxshi, lekin ba'zi mavzularda ko'proq amaliyot kerak edi.",
    user: { fullName: "Bekzod Alimov", image: null },
    createdAt: "2 hafta oldin",
  },
];

export default function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [expandedSections, setExpandedSections] = useState<number[]>([1]);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const toggleSection = (sectionId: number) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const totalLessons = mockSections.reduce(
    (acc, section) => acc + section.lessons.length,
    0
  );

  const totalDuration = "24 soat 30 daqiqa";

  // We use id here to acknowledge it's used (would fetch course by id in real app)
  console.log("Course ID:", id);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        {/* Hero section */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Course info */}
              <div className="lg:col-span-2">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge variant="secondary">{mockCourse.category.name}</Badge>
                  <Badge variant="outline">
                    {levelLabels[mockCourse.level]}
                  </Badge>
                </div>

                <h1 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
                  {mockCourse.name}
                </h1>

                <p className="mt-4 text-lg text-muted-foreground">
                  {mockCourse.about.split("\n")[0]}
                </p>

                {/* Stats */}
                <div className="mt-6 flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-foreground">
                      {mockCourse.averageRating}
                    </span>
                    <span className="text-muted-foreground">
                      ({mockCourse._count.ratings} baho)
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-5 w-5" />
                    <span>{mockCourse._count.purchasedBy} o&apos;quvchi</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <BookOpen className="h-5 w-5" />
                    <span>{totalLessons} dars</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span>{totalDuration}</span>
                  </div>
                </div>

                {/* Mentor */}
                <div className="mt-6 flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    {mockCourse.mentor.image ? (
                      <AvatarImage
                        src={`${apiUrl}/${mockCourse.mentor.image}`}
                        alt={mockCourse.mentor.fullName}
                      />
                    ) : null}
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {mockCourse.mentor.fullName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">
                      {mockCourse.mentor.fullName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {mockCourse.mentor.mentorProfile?.job}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pricing card */}
              <div className="lg:row-span-2">
                <Card className="sticky top-24 border-border overflow-hidden">
                  <div className="relative aspect-video">
                    <Image
                      src={`${apiUrl}/${mockCourse.banner}`}
                      alt={mockCourse.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <button className="rounded-full bg-white/90 p-4 transition-transform hover:scale-110">
                        <Play className="h-8 w-8 text-primary fill-primary" />
                      </button>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-foreground">
                        {formatPrice(mockCourse.price)}
                      </span>
                    </div>

                    <div className="mt-6 space-y-3">
                      <Link href={`/checkout/${mockCourse.id}`} className="block">
                        <Button className="w-full" size="lg">
                          Kursni sotib olish
                        </Button>
                      </Link>
                      <Button variant="outline" className="w-full" size="lg">
                        Savatga qo&apos;shish
                      </Button>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <PlayCircle className="h-4 w-4" />
                        <span>{totalDuration} video darslar</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>Amaliy vazifalar</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Award className="h-4 w-4" />
                        <span>Sertifikat</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Umrbod kirish</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Course content */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-12">
                {/* What you'll learn */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Nimalarni o&apos;rganasiz
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      "React.js asoslari va ilg'or texnikalar",
                      "React Hooks bilan ishlash",
                      "State management (Context, Redux)",
                      "React Router va navigatsiya",
                      "API bilan ishlash",
                      "Form handling va validation",
                      "Performance optimization",
                      "Real loyihalar yaratish",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Course curriculum */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Kurs dasturi
                  </h2>
                  <div className="space-y-3">
                    {mockSections.map((section) => (
                      <div
                        key={section.id}
                        className="rounded-xl border border-border overflow-hidden"
                      >
                        <button
                          onClick={() => toggleSection(section.id)}
                          className="flex w-full items-center justify-between bg-card p-4 text-left"
                        >
                          <div>
                            <h3 className="font-medium text-foreground">
                              {section.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {section.lessons.length} ta dars
                            </p>
                          </div>
                          {expandedSections.includes(section.id) ? (
                            <ChevronUp className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-muted-foreground" />
                          )}
                        </button>
                        {expandedSections.includes(section.id) && (
                          <div className="border-t border-border bg-background">
                            {section.lessons.map((lesson, index) => (
                              <div
                                key={lesson.id}
                                className={`flex items-center justify-between p-4 ${
                                  index !== section.lessons.length - 1
                                    ? "border-b border-border"
                                    : ""
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <PlayCircle className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-foreground">
                                    {lesson.name}
                                  </span>
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  {lesson.duration}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* About course */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Kurs haqida
                  </h2>
                  <div className="prose prose-invert max-w-none">
                    {mockCourse.about.split("\n").map((paragraph, index) => (
                      <p key={index} className="text-muted-foreground">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    O&apos;quvchilar fikrlari
                  </h2>
                  <div className="space-y-4">
                    {mockReviews.map((review) => (
                      <Card key={review.id} className="border-border">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <Avatar>
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {review.user.fullName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-medium text-foreground">
                                  {review.user.fullName}
                                </p>
                                <span className="text-xs text-muted-foreground">
                                  {review.createdAt}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 mt-1">
                                {Array.from({ length: review.rate }).map(
                                  (_, i) => (
                                    <Star
                                      key={i}
                                      className="h-4 w-4 fill-amber-400 text-amber-400"
                                    />
                                  )
                                )}
                              </div>
                              <p className="mt-2 text-sm text-muted-foreground">
                                {review.comment}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mentor info sidebar (mobile/tablet hidden, desktop visible) */}
              <div className="hidden lg:block">
                <Card className="sticky top-24 border-border">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">
                      Mentor haqida
                    </h3>
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="bg-primary/10 text-primary text-xl">
                          {mockCourse.mentor.fullName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">
                          {mockCourse.mentor.fullName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {mockCourse.mentor.mentorProfile?.job}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {mockCourse.mentor.mentorProfile?.about}
                    </p>
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Tajriba</span>
                        <span className="text-foreground">
                          {mockCourse.mentor.mentorProfile?.experience}+ yil
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
