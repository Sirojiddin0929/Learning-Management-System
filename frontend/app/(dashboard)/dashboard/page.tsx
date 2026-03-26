"use client";

import Link from "next/link";
import { useAuthStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Clock,
  Trophy,
  TrendingUp,
  ArrowRight,
  Play,
} from "lucide-react";

// Mock data
const stats = [
  {
    title: "Faol kurslar",
    value: "3",
    icon: BookOpen,
    change: "+1 bu oy",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "O'tilgan darslar",
    value: "47",
    icon: Play,
    change: "+12 bu hafta",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "O'rganish vaqti",
    value: "24s",
    icon: Clock,
    change: "+5s bu hafta",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    title: "Sertifikatlar",
    value: "2",
    icon: Trophy,
    change: "Yangi!",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
];

const activeCourses = [
  {
    id: "1",
    name: "React.js - Zamonaviy Frontend Dasturlash",
    progress: 65,
    totalLessons: 48,
    completedLessons: 31,
    lastLesson: "useEffect Hook",
  },
  {
    id: "2",
    name: "Node.js - Backend Dasturlash Kursi",
    progress: 30,
    totalLessons: 52,
    completedLessons: 16,
    lastLesson: "Express.js Middleware",
  },
  {
    id: "3",
    name: "UI/UX Dizayn - Figma Asoslari",
    progress: 85,
    totalLessons: 32,
    completedLessons: 27,
    lastLesson: "Prototip yaratish",
  },
];

const recentActivity = [
  {
    type: "lesson",
    title: "useEffect Hook",
    course: "React.js",
    time: "2 soat oldin",
  },
  {
    type: "homework",
    title: "React Components vazifasi",
    course: "React.js",
    time: "Kecha",
    status: "approved",
  },
  {
    type: "exam",
    title: "JavaScript Asoslari imtihoni",
    course: "React.js",
    time: "2 kun oldin",
    score: "85%",
  },
  {
    type: "lesson",
    title: "Express.js Middleware",
    course: "Node.js",
    time: "3 kun oldin",
  },
];

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Salom, {user?.fullName?.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Bugun nimani o&apos;rganmoqchisiz?
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-500">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Active courses */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Faol kurslar</CardTitle>
              <Link href="/dashboard/courses">
                <Button variant="ghost" size="sm" className="group">
                  Barchasi
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/learn/${course.id}`}
                  className="block"
                >
                  <div className="rounded-xl border border-border p-4 transition-colors hover:border-primary/50 hover:bg-accent/50">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground truncate">
                          {course.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Oxirgi dars: {course.lastLesson}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {course.completedLessons}/{course.totalLessons}
                      </Badge>
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">
                          {course.progress}%
                        </span>
                      </div>
                      <Progress value={course.progress} />
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent activity */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Faoliyat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div
                    className={`rounded-lg p-2 ${
                      activity.type === "lesson"
                        ? "bg-primary/10"
                        : activity.type === "homework"
                        ? "bg-emerald-500/10"
                        : "bg-amber-500/10"
                    }`}
                  >
                    {activity.type === "lesson" ? (
                      <Play
                        className={`h-4 w-4 ${
                          activity.type === "lesson"
                            ? "text-primary"
                            : ""
                        }`}
                      />
                    ) : activity.type === "homework" ? (
                      <BookOpen className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Trophy className="h-4 w-4 text-amber-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {activity.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.course} - {activity.time}
                    </p>
                    {activity.status && (
                      <Badge variant="success" className="mt-1">
                        Tasdiqlandi
                      </Badge>
                    )}
                    {activity.score && (
                      <Badge variant="warning" className="mt-1">
                        {activity.score}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Continue learning CTA */}
      <Card className="border-border bg-primary/5">
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              O&apos;rganishni davom ettiring
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              &ldquo;useEffect Hook&rdquo; darsidan davom eting
            </p>
          </div>
          <Link href="/learn/1">
            <Button className="group">
              Davom etish
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
