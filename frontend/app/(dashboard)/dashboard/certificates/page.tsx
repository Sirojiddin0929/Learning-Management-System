"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Download, ExternalLink, Calendar, Clock } from "lucide-react";

interface Certificate {
  id: string;
  courseName: string;
  instructorName: string;
  completedAt: string;
  certificateUrl: string;
  hoursCompleted: number;
}

const mockCertificates: Certificate[] = [
  {
    id: "1",
    courseName: "React.js - Zamonaviy Frontend",
    instructorName: "Abdulloh Karimov",
    completedAt: "2024-02-15",
    certificateUrl: "#",
    hoursCompleted: 42,
  },
  {
    id: "2",
    courseName: "Node.js Backend Development",
    instructorName: "Jasur Toshmatov",
    completedAt: "2024-01-20",
    certificateUrl: "#",
    hoursCompleted: 38,
  },
  {
    id: "3",
    courseName: "TypeScript Fundamental",
    instructorName: "Dilshod Rahimov",
    completedAt: "2023-12-10",
    certificateUrl: "#",
    hoursCompleted: 24,
  },
  {
    id: "4",
    courseName: "UI/UX Dizayn Asoslari",
    instructorName: "Nodira Azimova",
    completedAt: "2023-11-05",
    certificateUrl: "#",
    hoursCompleted: 32,
  },
];

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Sertifikatlar</h1>
        <p className="text-muted-foreground">
          Olingan sertifikatlaringiz va yutuqlaringiz
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-amber-100 p-3 dark:bg-amber-900/30">
                <Award className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Jami sertifikatlar</p>
                <p className="text-2xl font-bold text-foreground">
                  {mockCertificates.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Jami o&apos;qish vaqti</p>
                <p className="text-2xl font-bold text-foreground">
                  {mockCertificates.reduce((acc, c) => acc + c.hoursCompleted, 0)}{" "}
                  soat
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-emerald-100 p-3 dark:bg-emerald-900/30">
                <Calendar className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">So&apos;nggi sertifikat</p>
                <p className="text-2xl font-bold text-foreground">
                  {mockCertificates[0]?.completedAt || "-"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Certificates Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Barcha sertifikatlar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {mockCertificates.map((certificate) => (
              <div
                key={certificate.id}
                className="group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20"
              >
                {/* Certificate Design */}
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-amber-500/10 p-2">
                        <Award className="h-5 w-5 text-amber-600" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                      >
                        Tasdiqlangan
                      </Badge>
                    </div>
                    <div className="opacity-20">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 60 60"
                        fill="none"
                        className="text-amber-600"
                      >
                        <circle
                          cx="30"
                          cy="30"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M30 15L33.5 25H44L35.5 31.5L39 42L30 35L21 42L24.5 31.5L16 25H26.5L30 15Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold text-foreground">
                      {certificate.courseName}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Mentor: {certificate.instructorName}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{certificate.completedAt}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{certificate.hoursCompleted} soat</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 gap-2">
                      <Download className="h-4 w-4" />
                      Yuklab olish
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Ko&apos;rish
                    </Button>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-amber-200/30 blur-2xl dark:bg-amber-600/10" />
              </div>
            ))}
          </div>

          {mockCertificates.length === 0 && (
            <div className="py-12 text-center">
              <Award className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">
                Hali sertifikat olmagansiz
              </p>
              <Button className="mt-4" variant="outline">
                Kurslarni ko&apos;rish
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
