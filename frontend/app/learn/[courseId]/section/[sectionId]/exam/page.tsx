"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Exam, ExamAnswer } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle, Clock, AlertTriangle } from "lucide-react";

export default function ExamPage() {
  const params = useParams();
  const router = useRouter();
  const { token, user } = useAuthStore();
  const courseId = params.courseId as string;
  const sectionId = parseInt(params.sectionId as string);

  const [exams, setExams] = useState<Exam[]>([]);
  const [answers, setAnswers] = useState<Record<number, ExamAnswer>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    passed: boolean;
    corrects: number;
    wrongs: number;
  } | null>(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }
    loadExams();
  }, [token, sectionId]);

  useEffect(() => {
    if (result || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [result, timeLeft]);

  const loadExams = async () => {
    try {
      const data = await api.getExamsForStudent(sectionId, token!);
      setExams(data);
    } catch (error) {
      console.error("Failed to load exams:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (examId: number, answer: ExamAnswer) => {
    setAnswers((prev) => ({ ...prev, [examId]: answer }));
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const formattedAnswers = Object.entries(answers).map(([examId, answer]) => ({
        examId: parseInt(examId),
        answer,
      }));

      const response = await api.passExam(
        { sectionId, answers: formattedAnswers },
        token!
      );
      setResult(response);
    } catch (error) {
      console.error("Failed to submit exam:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-2xl mx-auto">
          <Card className={result.passed ? "border-green-500" : "border-red-500"}>
            <CardHeader className="text-center">
              {result.passed ? (
                <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
              ) : (
                <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
              )}
              <CardTitle className="text-2xl">
                {result.passed ? "Tabriklaymiz! Imtihondan o'tdingiz!" : "Afsuski, imtihondan o'ta olmadingiz"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-green-600">{result.corrects}</p>
                  <p className="text-sm text-muted-foreground">To&apos;g&apos;ri javoblar</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-red-600">{result.wrongs}</p>
                  <p className="text-sm text-muted-foreground">Noto&apos;g&apos;ri javoblar</p>
                </div>
              </div>
              <p className="text-lg">
                Natija: {result.corrects} / {result.corrects + result.wrongs} (
                {Math.round((result.corrects / (result.corrects + result.wrongs)) * 100)}%)
              </p>
              <div className="flex gap-4 justify-center pt-4">
                <Button variant="outline" onClick={() => router.push(`/learn/${courseId}`)}>
                  Kursga qaytish
                </Button>
                {!result.passed && (
                  <Button onClick={() => window.location.reload()}>
                    Qayta urinish
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Timer Header */}
      <div className="sticky top-0 z-10 bg-background border-b p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold">Bo&apos;lim imtihoni</h1>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
            timeLeft < 300 ? "bg-red-100 text-red-600" : "bg-muted"
          }`}>
            <Clock className="w-5 h-5" />
            <span className="font-mono text-lg font-bold">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Warning */}
        <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <p className="font-medium text-yellow-800 dark:text-yellow-200">Diqqat!</p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              Imtihon vaqti cheklangan. Barcha savollarga javob berishga harakat qiling.
              Sahifani yangilamaslikni so&apos;raymiz.
            </p>
          </div>
        </div>

        {/* Questions */}
        {exams.map((exam, index) => (
          <Card key={exam.id} className={answers[exam.id] ? "border-primary" : ""}>
            <CardHeader>
              <CardTitle className="text-lg flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                <span>{exam.question}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(["variantA", "variantB", "variantC", "variantD"] as ExamAnswer[]).map(
                (variant) => (
                  <label
                    key={variant}
                    className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                      answers[exam.id] === variant
                        ? "border-primary bg-primary/5"
                        : "hover:bg-muted"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`exam-${exam.id}`}
                      value={variant}
                      checked={answers[exam.id] === variant}
                      onChange={() => handleAnswerChange(exam.id, variant)}
                      className="w-4 h-4 text-primary"
                    />
                    <span className="font-medium text-muted-foreground">
                      {variant.replace("variant", "")}:
                    </span>
                    <span>{exam[variant]}</span>
                  </label>
                )
              )}
            </CardContent>
          </Card>
        ))}

        {/* Submit */}
        <div className="sticky bottom-0 bg-background border-t p-4 -mx-6">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Javob berilgan: {Object.keys(answers).length} / {exams.length}
            </p>
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={submitting || Object.keys(answers).length === 0}
            >
              {submitting ? "Tekshirilmoqda..." : "Imtihonni yakunlash"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
