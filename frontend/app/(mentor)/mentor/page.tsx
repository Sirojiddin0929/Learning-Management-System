"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Course, HomeworkSubmission, Question } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BookOpen,
  Users,
  MessageSquare,
  FileCheck,
  TrendingUp,
  Clock,
  ChevronRight,
  Star,
} from "lucide-react";

export default function MentorDashboard() {
  const router = useRouter();
  const { token, user } = useAuthStore();
  const [courses, setCourses] = useState<Course[]>([]);
  const [pendingSubmissions, setPendingSubmissions] = useState<HomeworkSubmission[]>([]);
  const [pendingQuestions, setPendingQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    pendingSubmissions: 0,
    pendingQuestions: 0,
  });

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }
    loadDashboardData();
  }, [token]);

  const loadDashboardData = async () => {
    try {
      // Load mentor's courses
      const coursesResponse = await api.getMyCourses({ limit: 10 }, token!);
      setCourses(coursesResponse.data);

      // Calculate total students
      let totalStudents = 0;
      coursesResponse.data.forEach((course) => {
        totalStudents += course._count?.purchasedBy || 0;
      });

      // Load pending submissions
      const submissionsResponse = await api.getAllSubmissions(
        { limit: 10, status: "PENDING" },
        token!
      );
      setPendingSubmissions(submissionsResponse.data);

      // Load questions for first course (simplified)
      if (coursesResponse.data.length > 0) {
        const questionsResponse = await api.getQuestionsByCourse(
          coursesResponse.data[0].id,
          { limit: 10 },
          token!
        );
        const unanswered = questionsResponse.data.filter((q) => !q.answer);
        setPendingQuestions(unanswered);
      }

      setStats({
        totalCourses: coursesResponse.total,
        totalStudents,
        pendingSubmissions: submissionsResponse.total,
        pendingQuestions: pendingQuestions.length,
      });
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold">Salom, {user?.fullName}!</h1>
        <p className="text-muted-foreground">
          Mentor panelingizga xush kelibsiz
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Kurslarim</p>
                <p className="text-3xl font-bold">{stats.totalCourses}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">O&apos;quvchilar</p>
                <p className="text-3xl font-bold">{stats.totalStudents}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tekshirilmagan vazifalar</p>
                <p className="text-3xl font-bold">{stats.pendingSubmissions}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center">
                <FileCheck className="w-6 h-6 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Javobsiz savollar</p>
                <p className="text-3xl font-bold">{pendingQuestions.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* My Courses */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Kurslarim</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/mentor/courses">
                Barchasi <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {courses.slice(0, 4).map((course) => (
              <Link
                key={course.id}
                href={`/mentor/courses/${course.id}`}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <img
                  src={api.getPublicFileUrl(course.banner)}
                  alt={course.name}
                  className="w-16 h-12 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{course.name}</p>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {course._count?.purchasedBy || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      {course.averageRating?.toFixed(1) || "0.0"}
                    </span>
                  </div>
                </div>
                <Badge variant={course.published ? "default" : "secondary"}>
                  {course.published ? "Faol" : "Qoralama"}
                </Badge>
              </Link>
            ))}
            {courses.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Hali kurs yo&apos;q</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Submissions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Tekshirilmagan vazifalar</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/mentor/submissions">
                Barchasi <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingSubmissions.slice(0, 5).map((submission) => (
              <div
                key={submission.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
              >
                <Avatar className="w-10 h-10">
                  <AvatarImage src={submission.user?.image || ""} />
                  <AvatarFallback>
                    {submission.user?.fullName?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {submission.user?.fullName || "O'quvchi"}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">
                    {submission.text || "Fayl yuborildi"}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-yellow-600">
                    <Clock className="w-3 h-3 mr-1" />
                    Kutilmoqda
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(submission.createdAt)}
                  </p>
                </div>
              </div>
            ))}
            {pendingSubmissions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileCheck className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Tekshirilmagan vazifa yo&apos;q</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Pending Questions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Javobsiz savollar</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/mentor/questions">
              Barchasi <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingQuestions.slice(0, 5).map((question) => (
              <div
                key={question.id}
                className="flex items-start gap-4 p-4 rounded-lg border"
              >
                <Avatar className="w-10 h-10">
                  <AvatarImage src={question.user?.image || ""} />
                  <AvatarFallback>
                    {question.user?.fullName?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{question.user?.fullName}</p>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(question.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {question.text}
                  </p>
                </div>
                <Button size="sm">Javob berish</Button>
              </div>
            ))}
            {pendingQuestions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Javobsiz savol yo&apos;q</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
