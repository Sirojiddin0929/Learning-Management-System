"use client";

import { useState, use } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  CheckCircle,
  Lock,
  FileText,
  HelpCircle,
  ArrowLeft,
} from "lucide-react";

// Mock course sections data
const mockSections = [
  {
    id: 1,
    name: "Kirish va Sozlash",
    lessons: [
      { id: "l1", name: "Kursga kirish", duration: "5:30", completed: true },
      { id: "l2", name: "Node.js va npm o'rnatish", duration: "12:45", completed: true },
      { id: "l3", name: "VS Code sozlamalari", duration: "8:20", completed: true },
    ],
    hasExam: false,
  },
  {
    id: 2,
    name: "React Asoslari",
    lessons: [
      { id: "l4", name: "JSX nima?", duration: "15:10", completed: true },
      { id: "l5", name: "Components yaratish", duration: "18:30", completed: true },
      { id: "l6", name: "Props bilan ishlash", duration: "14:25", completed: false },
      { id: "l7", name: "State va useState", duration: "22:40", completed: false },
    ],
    hasExam: true,
  },
  {
    id: 3,
    name: "React Hooks",
    lessons: [
      { id: "l8", name: "useEffect Hook", duration: "25:15", completed: false },
      { id: "l9", name: "useContext Hook", duration: "18:50", completed: false },
      { id: "l10", name: "useReducer Hook", duration: "20:30", completed: false },
      { id: "l11", name: "Custom Hooks yaratish", duration: "16:45", completed: false },
    ],
    hasExam: true,
  },
];

export default function LearnLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = use(params);
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2]);

  const toggleSection = (sectionId: number) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const totalLessons = mockSections.reduce(
    (acc, section) => acc + section.lessons.length,
    0
  );
  const completedLessons = mockSections.reduce(
    (acc, section) => acc + section.lessons.filter((l) => l.completed).length,
    0
  );
  const progress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-80 transform border-r border-border bg-card transition-transform duration-200 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold text-foreground">EduPlatform</span>
            </Link>
            <button
              className="lg:hidden text-muted-foreground hover:text-foreground"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Course info */}
          <div className="border-b border-border p-4">
            <Link
              href="/dashboard/courses"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-3"
            >
              <ArrowLeft className="h-4 w-4" />
              Kurslarimga qaytish
            </Link>
            <h2 className="font-semibold text-foreground line-clamp-2">
              React.js - Zamonaviy Frontend Dasturlash
            </h2>
            <div className="mt-3">
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-muted-foreground">
                  {completedLessons}/{totalLessons} dars
                </span>
                <span className="font-medium text-foreground">{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          </div>

          {/* Sections */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {mockSections.map((section) => (
                <div key={section.id} className="rounded-lg border border-border">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="flex w-full items-center justify-between p-3 text-left"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-foreground truncate">
                        {section.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {section.lessons.filter((l) => l.completed).length}/
                        {section.lessons.length} tugallandi
                      </p>
                    </div>
                    {expandedSections.includes(section.id) ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                  </button>

                  {expandedSections.includes(section.id) && (
                    <div className="border-t border-border">
                      {section.lessons.map((lesson) => {
                        const isActive = pathname.includes(lesson.id);
                        return (
                          <Link
                            key={lesson.id}
                            href={`/learn/${courseId}/lesson/${lesson.id}`}
                            onClick={() => setSidebarOpen(false)}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors",
                              isActive
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-accent hover:text-foreground"
                            )}
                          >
                            {lesson.completed ? (
                              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                            ) : (
                              <PlayCircle className="h-4 w-4 shrink-0" />
                            )}
                            <span className="flex-1 truncate">{lesson.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {lesson.duration}
                            </span>
                          </Link>
                        );
                      })}

                      {/* Section exam */}
                      {section.hasExam && (
                        <Link
                          href={`/learn/${courseId}/exam/${section.id}`}
                          onClick={() => setSidebarOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors border-t border-border",
                            pathname.includes(`exam/${section.id}`)
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-accent hover:text-foreground"
                          )}
                        >
                          <FileText className="h-4 w-4 shrink-0" />
                          <span className="flex-1">Bo&apos;lim imtihoni</span>
                          <Badge variant="outline" className="text-xs">
                            Test
                          </Badge>
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Help button */}
          <div className="border-t border-border p-4">
            <Link href={`/learn/${courseId}/questions`}>
              <Button variant="outline" className="w-full">
                <HelpCircle className="mr-2 h-4 w-4" />
                Savol berish
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-80">
        {/* Top bar (mobile) */}
        <header className="sticky top-0 z-30 flex h-14 items-center border-b border-border bg-background/80 backdrop-blur-xl px-4 lg:hidden">
          <button
            className="text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <span className="ml-3 font-medium text-foreground truncate">
            React.js Kursi
          </span>
        </header>

        {/* Page content */}
        <main>{children}</main>
      </div>
    </div>
  );
}
