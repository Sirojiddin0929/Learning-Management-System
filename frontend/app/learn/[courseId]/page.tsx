"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  BookOpen,
  Clock,
  Trophy,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function LearnCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = use(params);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const progress = 42;
  const completedLessons = 5;
  const totalLessons = 12;

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Course banner */}
        <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
          <Image
            src={`${apiUrl}/uploads/courses/39fd5bd6-b255-475a-9100-b1cc4ef5c67f.jpg`}
            alt="React.js Kursi"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <Badge variant="secondary" className="mb-3">
              Frontend
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              React.js - Zamonaviy Frontend Dasturlash
            </h1>
            <p className="mt-2 text-white/80 max-w-2xl">
              React.js asoslaridan boshlab, ilg&apos;or texnikalar va real loyihalar
              yaratishgacha
            </p>
          </div>
        </div>

        {/* Progress overview */}
        <Card className="border-border mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-foreground mb-2">
                  Sizning progressingiz
                </h2>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    <span>
                      {completedLessons}/{totalLessons} dars
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>8 soat 30 daqiqa qoldi</span>
                  </div>
                </div>
                <Progress value={progress} className="h-3" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {progress}% tugallandi
                </p>
              </div>

              <Link href={`/learn/${courseId}/lesson/l6`}>
                <Button size="lg" className="group">
                  <Play className="mr-2 h-5 w-5" />
                  Davom etish
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick stats */}
        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          <Card className="border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {completedLessons}
                </p>
                <p className="text-sm text-muted-foreground">Tugallangan darslar</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="rounded-xl bg-amber-500/10 p-3">
                <Trophy className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Topshirilgan imtihon</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <Clock className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">5s 45d</p>
                <p className="text-sm text-muted-foreground">O&apos;rganish vaqti</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Continue from */}
        <Card className="border-border bg-primary/5">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">
              Oxirgi to&apos;xtagan joyingiz
            </p>
            <h3 className="text-lg font-semibold text-foreground">
              Props bilan ishlash
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              React Asoslari bo&apos;limi - 14:25
            </p>
            <Link href={`/learn/${courseId}/lesson/l6`}>
              <Button className="mt-4">
                <Play className="mr-2 h-4 w-4" />
                Davom etish
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
