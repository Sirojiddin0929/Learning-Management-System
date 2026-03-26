"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Question } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  MessageCircle,
  CheckCircle2,
  Clock,
  ChevronRight,
  FileText,
  ImageIcon,
} from "lucide-react";

export default function QuestionsPage() {
  const router = useRouter();
  const { token, user } = useAuthStore();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }
    loadQuestions();
  }, [token]);

  const loadQuestions = async () => {
    try {
      const response = await api.getMyQuestions({ limit: 50 }, token!);
      setQuestions(response.data);
    } catch (error) {
      console.error("Failed to load questions:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      year: "numeric",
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Mening savollarim</h1>
          <p className="text-muted-foreground">
            Kurslar bo&apos;yicha bergan savollaringiz
          </p>
        </div>
      </div>

      {questions.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <MessageCircle className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Hali savol yo&apos;q</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Kurs darslarida tushunmagan joylaringiz bo&apos;lsa, savol berishingiz
              mumkin. Mentorlar sizga javob berishadi.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Questions List */}
          <div className="space-y-4">
            {questions.map((question) => (
              <Card
                key={question.id}
                className={`cursor-pointer transition-colors hover:border-primary ${
                  selectedQuestion?.id === question.id ? "border-primary" : ""
                }`}
                onClick={() => setSelectedQuestion(question)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          variant={question.answer ? "default" : "secondary"}
                          className={question.answer ? "bg-green-500" : ""}
                        >
                          {question.answer ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Javob berildi
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3 mr-1" />
                              Kutilmoqda
                            </>
                          )}
                        </Badge>
                        {question.course && (
                          <span className="text-xs text-muted-foreground truncate">
                            {question.course.name}
                          </span>
                        )}
                      </div>
                      <p className="text-sm line-clamp-2">{question.text}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {formatDate(question.createdAt)}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Question Detail */}
          <div className="lg:sticky lg:top-6">
            {selectedQuestion ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Savol tafsilotlari</CardTitle>
                    <Badge
                      variant={selectedQuestion.answer ? "default" : "secondary"}
                      className={selectedQuestion.answer ? "bg-green-500" : ""}
                    >
                      {selectedQuestion.answer ? "Javob berildi" : "Kutilmoqda"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Question */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={user?.image || ""} />
                        <AvatarFallback>
                          {user?.fullName?.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user?.fullName}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(selectedQuestion.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="whitespace-pre-wrap">{selectedQuestion.text}</p>
                      {selectedQuestion.file && (
                        <div className="mt-3 flex items-center gap-2 text-sm text-primary">
                          <ImageIcon className="w-4 h-4" />
                          <a
                            href={api.getPublicFileUrl(selectedQuestion.file)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            Biriktirilgan fayl
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Answer */}
                  {selectedQuestion.answer ? (
                    <div className="space-y-3 border-t pt-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage
                            src={selectedQuestion.answer.user?.image || ""}
                          />
                          <AvatarFallback>
                            {selectedQuestion.answer.user?.fullName?.charAt(0) ||
                              "M"}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">
                            {selectedQuestion.answer.user?.fullName || "Mentor"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(selectedQuestion.answer.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                        <p className="whitespace-pre-wrap">
                          {selectedQuestion.answer.text}
                        </p>
                        {selectedQuestion.answer.file && (
                          <div className="mt-3 flex items-center gap-2 text-sm text-primary">
                            <FileText className="w-4 h-4" />
                            <a
                              href={api.getPublicFileUrl(
                                selectedQuestion.answer.file
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              Biriktirilgan fayl
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="border-t pt-6">
                      <div className="flex items-center justify-center py-8 text-center">
                        <div>
                          <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                          <p className="font-medium">Javob kutilmoqda</p>
                          <p className="text-sm text-muted-foreground">
                            Mentor tez orada javob beradi
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <MessageCircle className="w-12 h-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">
                    Tafsilotlarni ko&apos;rish uchun savolni tanlang
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
