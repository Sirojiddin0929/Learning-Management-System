"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Users,
  Star,
  BookOpen,
} from "lucide-react";

const levelLabels: Record<string, string> = {
  BEGINNER: "Boshlang'ich",
  PRE_INTERMEDIATE: "O'rta boshlang'ich",
  INTERMEDIATE: "O'rta",
  UPPER_INTERMEDIATE: "Yuqori o'rta",
  ADVANCED: "Murakkab",
};

// Mock courses
const mockCourses = [
  {
    id: "1",
    name: "React.js - Zamonaviy Frontend Dasturlash",
    banner: "uploads/courses/39fd5bd6-b255-475a-9100-b1cc4ef5c67f.jpg",
    category: "Frontend",
    mentor: "Abdulloh Rahimov",
    level: "INTERMEDIATE",
    price: 500000,
    students: 245,
    rating: 4.8,
    sections: 12,
    published: true,
  },
  {
    id: "2",
    name: "Node.js - Backend Dasturlash Kursi",
    banner: "uploads/courses/57bc2c54-8c9d-497c-bbd3-b1b83c96c6a0.jpg",
    category: "Backend",
    mentor: "Jasur Karimov",
    level: "INTERMEDIATE",
    price: 600000,
    students: 189,
    rating: 4.9,
    sections: 15,
    published: true,
  },
  {
    id: "3",
    name: "UI/UX Dizayn - Figma Asoslari",
    banner: "uploads/courses/bd04eb55-94dc-430e-99c4-9706024160fd.jpg",
    category: "Dizayn",
    mentor: "Nilufar Saidova",
    level: "BEGINNER",
    price: 400000,
    students: 312,
    rating: 4.7,
    sections: 8,
    published: true,
  },
  {
    id: "4",
    name: "Python Dasturlash - Asoslar",
    banner: "uploads/courses/fcb3167a-146f-4d79-9bd6-c6825b5db8e6.jpg",
    category: "Backend",
    mentor: "Akmal Toshmatov",
    level: "BEGINNER",
    price: 450000,
    students: 178,
    rating: 4.6,
    sections: 10,
    published: false,
  },
];

export default function AdminCoursesPage() {
  const [search, setSearch] = useState("");
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const filteredCourses = mockCourses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Kurslar</h1>
          <p className="text-muted-foreground mt-1">
            Barcha kurslarni boshqaring
          </p>
        </div>
        <Link href="/admin/courses/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Yangi kurs qo&apos;shish
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {mockCourses.length}
            </p>
            <p className="text-sm text-muted-foreground">Jami kurslar</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {mockCourses.filter((c) => c.published).length}
            </p>
            <p className="text-sm text-muted-foreground">Nashr qilingan</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {mockCourses.reduce((acc, c) => acc + c.students, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Jami o&apos;quvchilar</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {(
                mockCourses.reduce((acc, c) => acc + c.rating, 0) /
                mockCourses.length
              ).toFixed(1)}
            </p>
            <p className="text-sm text-muted-foreground">O&apos;rtacha reyting</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="border-border">
        <CardHeader>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Kurs qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredCourses.map((course) => (
              <Card
                key={course.id}
                className="border-border overflow-hidden group"
              >
                <div className="flex">
                  {/* Image */}
                  <div className="relative w-32 sm:w-40 shrink-0">
                    <Image
                      src={`${apiUrl}/${course.banner}`}
                      alt={course.name}
                      fill
                      className="object-cover"
                    />
                    {!course.published && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <Badge variant="secondary">Qoralama</Badge>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge variant="outline" className="mb-2">
                          {course.category}
                        </Badge>
                        <h3 className="font-semibold text-foreground line-clamp-1">
                          {course.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {course.mentor}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {course.students}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        {course.rating}
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        {course.sections}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <p className="font-semibold text-primary">
                        {formatPrice(course.price)}
                      </p>
                      <div className="flex items-center gap-1">
                        <Link href={`/courses/${course.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link href={`/admin/courses/${course.id}/edit`}>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">Kurs topilmadi</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
