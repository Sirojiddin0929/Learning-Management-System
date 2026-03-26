import Image from "next/image";
import Link from "next/link";
import { Star, Users, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Course } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

const levelLabels: Record<string, string> = {
  BEGINNER: "Boshlang'ich",
  PRE_INTERMEDIATE: "O'rta boshlang'ich",
  INTERMEDIATE: "O'rta",
  UPPER_INTERMEDIATE: "Yuqori o'rta",
  ADVANCED: "Murakkab",
};

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  return (
    <Link href={`/courses/${course.id}`}>
      <Card className="group overflow-hidden transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={`${apiUrl}/${course.banner}`}
            alt={course.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
              {levelLabels[course.level] || course.level}
            </Badge>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            {course.category && (
              <Badge variant="outline" className="text-xs">
                {course.category.name}
              </Badge>
            )}
          </div>

          <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {course.name}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {course.about}
          </p>

          {course.mentor && (
            <div className="mt-4 flex items-center gap-2">
              <Avatar className="h-6 w-6">
                {course.mentor.image ? (
                  <AvatarImage
                    src={`${apiUrl}/${course.mentor.image}`}
                    alt={course.mentor.fullName}
                  />
                ) : null}
                <AvatarFallback className="text-xs">
                  {course.mentor.fullName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">
                {course.mentor.fullName}
              </span>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {course.averageRating !== undefined && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span>{course.averageRating.toFixed(1)}</span>
                </div>
              )}
              {course._count?.purchasedBy !== undefined && (
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course._count.purchasedBy}</span>
                </div>
              )}
              {course._count?.sections !== undefined && (
                <div className="flex items-center gap-1">
                  <BookOpen className="h-4 w-4" />
                  <span>{course._count.sections} bo&apos;lim</span>
                </div>
              )}
            </div>
            <p className="font-bold text-primary">
              {formatPrice(Number(course.price))}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
