"use client";

import { useState, use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  CheckCircle,
  MessageSquare,
  Clock,
  Play,
} from "lucide-react";

// Mock lesson data
const mockLesson = {
  id: "l6",
  name: "Props bilan ishlash",
  about: `Bu darsda React componentlarida props (properties) bilan qanday ishlashni o'rganamiz.

Props - bu parent componentdan child componentga ma'lumot uzatish usuli. Props read-only bo'lib, child component ularni o'zgartira olmaydi.

Darsda quyidagilarni ko'rib chiqamiz:
- Props nima va nima uchun kerak
- Props uzatish va qabul qilish
- Default props
- Props validation with PropTypes
- Destructuring props
- Children prop
- Spread operator bilan props uzatish`,
  video: "uploads/lessons/bad6b6a9-5ef8-4743-be76-7f6e980ccb77.mp4",
  duration: "14:25",
  sectionId: 2,
  files: [
    { id: 1, name: "Props_qollanma.pdf", size: "1.2 MB" },
    { id: 2, name: "kod_namunalari.zip", size: "256 KB" },
  ],
  homework: {
    id: 1,
    task: "UserCard componenti yarating. U quyidagi propslarni qabul qilishi kerak: name (string), age (number), avatar (string, ixtiyoriy), isOnline (boolean). Component foydalanuvchi ma'lumotlarini chiroyli ko'rsatishi kerak.",
    deadline: "3 kun",
  },
  completed: false,
};

const mockComments = [
  {
    id: 1,
    user: { fullName: "Sardor Tursunov" },
    text: "Juda tushunarli tushuntirildi, rahmat!",
    time: "2 soat oldin",
    replies: 1,
  },
  {
    id: 2,
    user: { fullName: "Madina Karimova" },
    text: "Children prop haqida ko'proq ma'lumot berilsa yaxshi bo'lardi.",
    time: "5 soat oldin",
    replies: 2,
  },
];

export default function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = use(params);
  const [isCompleted, setIsCompleted] = useState(mockLesson.completed);
  const [showHomework, setShowHomework] = useState(false);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const handleMarkComplete = () => {
    setIsCompleted(true);
    // API call to mark lesson as viewed
  };

  return (
    <div className="min-h-screen">
      {/* Video player section */}
      <div className="relative bg-black aspect-video max-h-[70vh]">
        <video
          className="w-full h-full"
          controls
          poster={`${apiUrl}/uploads/courses/39fd5bd6-b255-475a-9100-b1cc4ef5c67f.jpg`}
        >
          <source src={`${apiUrl}/${mockLesson.video}`} type="video/mp4" />
          Brauzeringiz video formatini qo&apos;llab-quvvatlamaydi.
        </video>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Lesson header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">React Asoslari</Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {mockLesson.duration}
              </div>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {mockLesson.name}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {isCompleted ? (
              <Badge variant="success" className="gap-1">
                <CheckCircle className="h-4 w-4" />
                Tugallandi
              </Badge>
            ) : (
              <Button onClick={handleMarkComplete}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Tugallandi deb belgilash
              </Button>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between py-4 border-y border-border mb-8">
          <Link href={`/learn/${courseId}/lesson/l5`}>
            <Button variant="ghost" size="sm">
              <ChevronLeft className="mr-1 h-4 w-4" />
              Oldingi dars
            </Button>
          </Link>
          <Link href={`/learn/${courseId}/lesson/l7`}>
            <Button variant="ghost" size="sm">
              Keyingi dars
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Dars haqida
              </h2>
              <div className="prose prose-invert prose-sm max-w-none">
                {mockLesson.about.split("\n").map((paragraph, index) => (
                  <p key={index} className="text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Homework */}
            {mockLesson.homework && (
              <Card className="border-border">
                <CardHeader
                  className="cursor-pointer"
                  onClick={() => setShowHomework(!showHomework)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Uy vazifasi
                    </CardTitle>
                    <Badge variant="outline">
                      {mockLesson.homework.deadline} qoldi
                    </Badge>
                  </div>
                </CardHeader>
                {showHomework && (
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground mb-4">
                      {mockLesson.homework.task}
                    </p>
                    <Link href={`/learn/${courseId}/homework/${mockLesson.homework.id}`}>
                      <Button>
                        <FileText className="mr-2 h-4 w-4" />
                        Vazifani topshirish
                      </Button>
                    </Link>
                  </CardContent>
                )}
              </Card>
            )}

            {/* Comments */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Izohlar ({mockComments.length})
              </h2>

              <div className="space-y-4">
                {mockComments.map((comment) => (
                  <Card key={comment.id} className="border-border">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {comment.user.fullName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-foreground">
                              {comment.user.fullName}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {comment.time}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {comment.text}
                          </p>
                          <button className="mt-2 text-sm text-primary hover:underline">
                            {comment.replies} ta javob
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Add comment */}
                <Card className="border-border">
                  <CardContent className="p-4">
                    <textarea
                      placeholder="Izoh yozing..."
                      className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      rows={3}
                    />
                    <div className="mt-3 flex justify-end">
                      <Button size="sm">Yuborish</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resources */}
            {mockLesson.files.length > 0 && (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-base">Dars materiallari</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  {mockLesson.files.map((file) => (
                    <button
                      key={file.id}
                      className="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:bg-accent"
                    >
                      <Download className="h-4 w-4 text-primary" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {file.size}
                        </p>
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Next lesson */}
            <Card className="border-border bg-primary/5">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-2">
                  Keyingi dars
                </p>
                <h3 className="font-medium text-foreground">
                  State va useState
                </h3>
                <p className="text-sm text-muted-foreground mt-1">22:40</p>
                <Link href={`/learn/${courseId}/lesson/l7`}>
                  <Button className="w-full mt-4" size="sm">
                    <Play className="mr-2 h-4 w-4" />
                    Darsni boshlash
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
