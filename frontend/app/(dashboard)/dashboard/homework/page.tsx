"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  Calendar,
  BookOpen,
  ChevronRight,
} from "lucide-react";

interface Homework {
  id: string;
  title: string;
  courseName: string;
  lessonName: string;
  dueDate: string;
  status: "pending" | "submitted" | "graded" | "overdue";
  grade?: number;
  maxGrade: number;
  description: string;
}

const mockHomework: Homework[] = [
  {
    id: "1",
    title: "React Component yaratish",
    courseName: "React.js - Zamonaviy Frontend",
    lessonName: "Dars 5: Componentlar",
    dueDate: "2024-03-20",
    status: "pending",
    maxGrade: 100,
    description: "Qayta foydalanish mumkin bo'lgan Button komponenti yarating",
  },
  {
    id: "2",
    title: "REST API integratsiya",
    courseName: "Node.js Backend Development",
    lessonName: "Dars 8: API yaratish",
    dueDate: "2024-03-18",
    status: "submitted",
    maxGrade: 100,
    description: "CRUD operatsiyalari bilan REST API yarating",
  },
  {
    id: "3",
    title: "TypeScript Interface",
    courseName: "TypeScript Fundamental",
    lessonName: "Dars 3: Interfaces",
    dueDate: "2024-03-15",
    status: "graded",
    grade: 95,
    maxGrade: 100,
    description: "Interface va Type alias farqlarini amalda ko'rsating",
  },
  {
    id: "4",
    title: "Database Schema",
    courseName: "Node.js Backend Development",
    lessonName: "Dars 6: PostgreSQL",
    dueDate: "2024-03-10",
    status: "overdue",
    maxGrade: 100,
    description: "E-commerce uchun database schema loyihalang",
  },
];

const statusConfig = {
  pending: {
    label: "Kutilmoqda",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    icon: Clock,
  },
  submitted: {
    label: "Topshirildi",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    icon: Upload,
  },
  graded: {
    label: "Baholandi",
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    icon: CheckCircle,
  },
  overdue: {
    label: "Muddati o'tgan",
    color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    icon: AlertCircle,
  },
};

export default function HomeworkPage() {
  const [filter, setFilter] = useState<string>("all");

  const filteredHomework =
    filter === "all"
      ? mockHomework
      : mockHomework.filter((hw) => hw.status === filter);

  const stats = {
    total: mockHomework.length,
    pending: mockHomework.filter((hw) => hw.status === "pending").length,
    submitted: mockHomework.filter((hw) => hw.status === "submitted").length,
    graded: mockHomework.filter((hw) => hw.status === "graded").length,
  };

  const completionRate = Math.round(
    ((stats.submitted + stats.graded) / stats.total) * 100
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Uy vazifalari</h1>
        <p className="text-muted-foreground">
          Barcha uy vazifalaringizni boshqaring
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-primary/10 p-3">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Jami vazifalar</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-amber-100 p-3 dark:bg-amber-900/30">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Kutilmoqda</p>
                <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
                <Upload className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Topshirildi</p>
                <p className="text-2xl font-bold text-foreground">
                  {stats.submitted}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-emerald-100 p-3 dark:bg-emerald-900/30">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Baholandi</p>
                <p className="text-2xl font-bold text-foreground">{stats.graded}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Umumiy progress</p>
              <p className="text-sm text-muted-foreground">
                {stats.submitted + stats.graded} / {stats.total} vazifa topshirildi
              </p>
            </div>
            <span className="text-2xl font-bold text-primary">{completionRate}%</span>
          </div>
          <Progress value={completionRate} className="mt-4 h-2" />
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "all", label: "Barchasi" },
          { key: "pending", label: "Kutilmoqda" },
          { key: "submitted", label: "Topshirildi" },
          { key: "graded", label: "Baholandi" },
          { key: "overdue", label: "Muddati o'tgan" },
        ].map((item) => (
          <Button
            key={item.key}
            variant={filter === item.key ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(item.key)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {/* Homework List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Vazifalar ro&apos;yxati
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredHomework.map((homework) => {
              const StatusIcon = statusConfig[homework.status].icon;
              return (
                <div
                  key={homework.id}
                  className="group rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground truncate">
                          {homework.title}
                        </h3>
                        <Badge
                          className={statusConfig[homework.status].color}
                          variant="secondary"
                        >
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {statusConfig[homework.status].label}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {homework.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          {homework.courseName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {homework.dueDate}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {homework.status === "graded" && homework.grade && (
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Baho</p>
                          <p className="text-lg font-bold text-emerald-600">
                            {homework.grade}/{homework.maxGrade}
                          </p>
                        </div>
                      )}
                      <Button variant="ghost" size="sm" className="gap-1">
                        Batafsil
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredHomework.length === 0 && (
            <div className="py-12 text-center">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">Vazifa topilmadi</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
