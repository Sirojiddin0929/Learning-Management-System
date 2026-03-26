"use client";

import { useState } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { CourseCard } from "@/components/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Course, CourseLevel } from "@/lib/types";

// Mock data
const categories = [
  { id: 0, name: "Barchasi" },
  { id: 1, name: "Frontend" },
  { id: 2, name: "Backend" },
  { id: 3, name: "Dizayn" },
  { id: 4, name: "Mobile" },
  { id: 5, name: "Marketing" },
];

const levels: { value: CourseLevel | "all"; label: string }[] = [
  { value: "all", label: "Barcha darajalar" },
  { value: "BEGINNER", label: "Boshlang'ich" },
  { value: "PRE_INTERMEDIATE", label: "O'rta boshlang'ich" },
  { value: "INTERMEDIATE", label: "O'rta" },
  { value: "UPPER_INTERMEDIATE", label: "Yuqori o'rta" },
  { value: "ADVANCED", label: "Murakkab" },
];

const mockCourses: Course[] = [
  {
    id: "1",
    name: "React.js - Zamonaviy Frontend Dasturlash",
    about: "React.js asoslaridan boshlab, ilg'or texnikalar va real loyihalar yaratishgacha bo'lgan to'liq kurs.",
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
    mentor: { id: 1, phone: "+998901234567", fullName: "Abdulloh Rahimov", image: null, role: "MENTOR", createdAt: new Date().toISOString() },
    averageRating: 4.8,
    _count: { sections: 12, purchasedBy: 245, ratings: 89 },
  },
  {
    id: "2",
    name: "Node.js - Backend Dasturlash Kursi",
    about: "Node.js va Express.js yordamida professional darajada server tomonini dasturlashni o'rganing.",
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
    mentor: { id: 2, phone: "+998901234568", fullName: "Jasur Karimov", image: null, role: "MENTOR", createdAt: new Date().toISOString() },
    averageRating: 4.9,
    _count: { sections: 15, purchasedBy: 189, ratings: 67 },
  },
  {
    id: "3",
    name: "UI/UX Dizayn - Figma Asoslari",
    about: "Figma dasturida professional dizayn yaratishni noldan o'rganing. Real loyihalar bilan amaliyot.",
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
    mentor: { id: 3, phone: "+998901234569", fullName: "Nilufar Saidova", image: null, role: "MENTOR", createdAt: new Date().toISOString() },
    averageRating: 4.7,
    _count: { sections: 8, purchasedBy: 312, ratings: 124 },
  },
  {
    id: "4",
    name: "Python Dasturlash - Asoslar",
    about: "Python dasturlash tilini noldan professional darajagacha o'rganing. Data Science va AI uchun asos.",
    price: 450000,
    banner: "uploads/courses/fcb3167a-146f-4d79-9bd6-c6825b5db8e6.jpg",
    introVideo: null,
    level: "BEGINNER",
    published: true,
    categoryId: 2,
    mentorId: 4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: 2, name: "Backend", createdAt: new Date().toISOString() },
    mentor: { id: 4, phone: "+998901234570", fullName: "Akmal Toshmatov", image: null, role: "MENTOR", createdAt: new Date().toISOString() },
    averageRating: 4.6,
    _count: { sections: 10, purchasedBy: 178, ratings: 56 },
  },
  {
    id: "5",
    name: "Flutter - Cross Platform Dasturlash",
    about: "Bir kod bazasi bilan iOS va Android uchun professional ilovalar yarating.",
    price: 700000,
    banner: "uploads/courses/6a2a2087-ec2c-4be2-aceb-664a13bc9a75.jpg",
    introVideo: null,
    level: "INTERMEDIATE",
    published: true,
    categoryId: 4,
    mentorId: 5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: 4, name: "Mobile", createdAt: new Date().toISOString() },
    mentor: { id: 5, phone: "+998901234571", fullName: "Bobur Karimov", image: null, role: "MENTOR", createdAt: new Date().toISOString() },
    averageRating: 4.9,
    _count: { sections: 14, purchasedBy: 156, ratings: 48 },
  },
  {
    id: "6",
    name: "Digital Marketing Kursi",
    about: "SMM, SEO, kontekst reklama va email marketing - zamonaviy marketingning barcha jihatlari.",
    price: 350000,
    banner: "uploads/courses/7fb2272b-617f-4a71-b8df-4ef806734173.png",
    introVideo: null,
    level: "BEGINNER",
    published: true,
    categoryId: 5,
    mentorId: 6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: 5, name: "Marketing", createdAt: new Date().toISOString() },
    mentor: { id: 6, phone: "+998901234572", fullName: "Dilnoza Azimova", image: null, role: "MENTOR", createdAt: new Date().toISOString() },
    averageRating: 4.5,
    _count: { sections: 6, purchasedBy: 234, ratings: 78 },
  },
];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | "all">("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = mockCourses.filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(search.toLowerCase()) ||
      course.about.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === 0 || course.categoryId === selectedCategory;
    const matchesLevel =
      selectedLevel === "all" || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory(0);
    setSelectedLevel("all");
  };

  const hasActiveFilters =
    search || selectedCategory !== 0 || selectedLevel !== "all";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        {/* Hero section */}
        <section className="border-b border-border bg-card/50">
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
              Barcha kurslar
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Professional mentorlardan sifatli ta&apos;lim oling
            </p>

            {/* Search and filters */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Kurs qidirish..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="sm:w-auto"
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filterlar
              </Button>
            </div>

            {/* Filter options */}
            {showFilters && (
              <div className="mt-6 space-y-4 rounded-xl border border-border bg-card p-4">
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    Kategoriya
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                          selectedCategory === category.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    Daraja
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {levels.map((level) => (
                      <button
                        key={level.value}
                        onClick={() => setSelectedLevel(level.value)}
                        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                          selectedLevel === level.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Active filters */}
            {hasActiveFilters && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Faol filterlar:
                </span>
                {search && (
                  <Badge variant="secondary" className="gap-1">
                    Qidiruv: {search}
                    <button onClick={() => setSearch("")}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {selectedCategory !== 0 && (
                  <Badge variant="secondary" className="gap-1">
                    {categories.find((c) => c.id === selectedCategory)?.name}
                    <button onClick={() => setSelectedCategory(0)}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {selectedLevel !== "all" && (
                  <Badge variant="secondary" className="gap-1">
                    {levels.find((l) => l.value === selectedLevel)?.label}
                    <button onClick={() => setSelectedLevel("all")}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:underline"
                >
                  Barchasini tozalash
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Course grid */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground">
                {filteredCourses.length} ta kurs topildi
              </p>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Search className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-foreground">
                  Kurs topilmadi
                </h3>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  Qidiruv so&apos;rovingizga mos kurs topilmadi. Boshqa kalit
                  so&apos;zlar bilan qidiring.
                </p>
                <Button onClick={clearFilters} className="mt-4">
                  Filterlarni tozalash
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
