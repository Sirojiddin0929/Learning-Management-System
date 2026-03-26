"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, BookOpen, ArrowRight } from "lucide-react";

// Mock data for purchased courses
const purchasedCourses = [
  {
    id: "1",
    name: "React.js - Zamonaviy Frontend Dasturlash",
    banner: "uploads/courses/39fd5bd6-b255-475a-9100-b1cc4ef5c67f.jpg",
    mentor: "Abdulloh Rahimov",
    progress: 65,
    totalLessons: 48,
    completedLessons: 31,
    totalDuration: "24 soat",
    lastAccessed: "2 soat oldin",
    category: "Frontend",
  },
  {
    id: "2",
    name: "Node.js - Backend Dasturlash Kursi",
    banner: "uploads/courses/57bc2c54-8c9d-497c-bbd3-b1b83c96c6a0.jpg",
    mentor: "Jasur Karimov",
    progress: 30,
    totalLessons: 52,
    completedLessons: 16,
    totalDuration: "32 soat",
    lastAccessed: "1 kun oldin",
    category: "Backend",
  },
  {
    id: "3",
    name: "UI/UX Dizayn - Figma Asoslari",
    banner: "uploads/courses/bd04eb55-94dc-430e-99c4-9706024160fd.jpg",
    mentor: "Nilufar Saidova",
    progress: 85,
    totalLessons: 32,
    completedLessons: 27,
    totalDuration: "16 soat",
    lastAccessed: "5 kun oldin",
    category: "Dizayn",
  },
];

export default function MyCoursesPage() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mening kurslarim</h1>
          <p className="text-muted-foreground mt-1">
            Sotib olingan kurslaringiz va progress
          </p>
        </div>
        <Link href="/courses">
          <Button variant="outline" className="group">
            Yangi kurs qo&apos;shish
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>

      {purchasedCourses.length === 0 ? (
        <Card className="border-border">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground">
              Hali kurs sotib olmadingiz
            </h3>
            <p className="text-muted-foreground mt-2 max-w-sm">
              Kurslarni ko&apos;rib chiqing va o&apos;zingizga mos bo&apos;lganini tanlang
            </p>
            <Link href="/courses" className="mt-6">
              <Button>Kurslarni ko&apos;rish</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {purchasedCourses.map((course) => (
            <Card
              key={course.id}
              className="group overflow-hidden border-border transition-all hover:border-primary/50"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={`${apiUrl}/${course.banner}`}
                  alt={course.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                    {course.category}
                  </Badge>
                </div>
                {/* Play button overlay */}
                <Link
                  href={`/learn/${course.id}`}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div className="rounded-full bg-primary p-4 shadow-lg">
                    <Play className="h-6 w-6 text-primary-foreground fill-primary-foreground" />
                  </div>
                </Link>
              </div>

              <CardContent className="p-5">
                <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                  {course.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {course.mentor}
                </p>

                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.totalLessons} dars</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.totalDuration}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">
                      {course.completedLessons}/{course.totalLessons} dars
                    </span>
                    <span className="font-medium text-foreground">
                      {course.progress}%
                    </span>
                  </div>
                  <Progress value={course.progress} />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    Oxirgi kirish: {course.lastAccessed}
                  </span>
                  <Link href={`/learn/${course.id}`}>
                    <Button size="sm">Davom etish</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
