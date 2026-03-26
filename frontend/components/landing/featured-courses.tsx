import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course-card";
import type { Course } from "@/lib/types";

// Mock data for demonstration
const mockCourses: Course[] = [
  {
    id: "1",
    name: "React.js - Zamonaviy Frontend Dasturlash",
    about:
      "React.js asoslaridan boshlab, ilg'or texnikalar va real loyihalar yaratishgacha bo'lgan to'liq kurs.",
    price: 500000,
    banner: "uploads/courses/39fd5bd6-b255-475a-9100-b1cc4ef5c67f.jpg",
    introVideo: null,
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
      role: "MENTOR",
      createdAt: new Date().toISOString(),
    },
    averageRating: 4.8,
    _count: { sections: 12, purchasedBy: 245, ratings: 89 },
  },
  {
    id: "2",
    name: "Node.js - Backend Dasturlash Kursi",
    about:
      "Node.js va Express.js yordamida professional darajada server tomonini dasturlashni o'rganing.",
    price: 600000,
    banner: "uploads/courses/57bc2c54-8c9d-497c-bbd3-b1b83c96c6a0.jpg",
    introVideo: null,
    level: "INTERMEDIATE",
    published: true,
    categoryId: 2,
    mentorId: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: 2, name: "Backend", createdAt: new Date().toISOString() },
    mentor: {
      id: 2,
      phone: "+998901234568",
      fullName: "Jasur Karimov",
      image: null,
      role: "MENTOR",
      createdAt: new Date().toISOString(),
    },
    averageRating: 4.9,
    _count: { sections: 15, purchasedBy: 189, ratings: 67 },
  },
  {
    id: "3",
    name: "UI/UX Dizayn - Figma Asoslari",
    about:
      "Figma dasturida professional dizayn yaratishni noldan o'rganing. Real loyihalar bilan amaliyot.",
    price: 400000,
    banner: "uploads/courses/bd04eb55-94dc-430e-99c4-9706024160fd.jpg",
    introVideo: null,
    level: "BEGINNER",
    published: true,
    categoryId: 3,
    mentorId: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: 3, name: "Dizayn", createdAt: new Date().toISOString() },
    mentor: {
      id: 3,
      phone: "+998901234569",
      fullName: "Nilufar Saidova",
      image: null,
      role: "MENTOR",
      createdAt: new Date().toISOString(),
    },
    averageRating: 4.7,
    _count: { sections: 8, purchasedBy: 312, ratings: 124 },
  },
];

export function FeaturedCourses() {
  return (
    <section className="py-24 lg:py-32 bg-card/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Mashhur kurslar
            </h2>
            <p className="mt-2 text-muted-foreground">
              Eng ko&apos;p sotib olingan va yuqori baholangan kurslar
            </p>
          </div>
          <Link href="/courses">
            <Button variant="outline" className="group">
              Barcha kurslar
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mockCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
