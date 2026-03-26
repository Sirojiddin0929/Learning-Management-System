const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface RequestOptions extends RequestInit {
  token?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { token, ...fetchOptions } = options;

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || "Request failed");
    }

    return response.json();
  }

  // Auth
  async login(phone: string, password: string) {
    return this.request<{
      accessToken: string;
      refreshToken: string;
      user: import("./types").User;
    }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ phone, password }),
    });
  }

  async register(data: {
    phone: string;
    password: string;
    fullName: string;
  }) {
    return this.request<{ message: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async verifyOtp(phone: string, code: string) {
    return this.request<{
      accessToken: string;
      refreshToken: string;
      user: import("./types").User;
    }>("/verification/verify", {
      method: "POST",
      body: JSON.stringify({ phone, code }),
    });
  }

  async refreshToken(refreshToken: string) {
    return this.request<{
      accessToken: string;
      refreshToken: string;
    }>("/auth/refresh", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    });
  }

  // Courses
  async getCourses(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    level?: string;
    search?: string;
  }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", params.page.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.categoryId)
      searchParams.set("categoryId", params.categoryId.toString());
    if (params?.level) searchParams.set("level", params.level);
    if (params?.search) searchParams.set("search", params.search);

    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Course>>(
      `/courses${query ? `?${query}` : ""}`
    );
  }

  async getCourse(id: string, token?: string) {
    return this.request<import("./types").Course>(`/courses/${id}`, { token });
  }

  async getCategories() {
    return this.request<import("./types").CourseCategory[]>("/course-category");
  }

  // My Courses (Student)
  async getMyPurchasedCourses(token: string) {
    return this.request<import("./types").PurchasedCourse[]>("/my/courses", {
      token,
    });
  }

  async getMyCourse(courseId: string, token: string) {
    return this.request<{
      course: import("./types").Course;
      sections: import("./types").LessonSection[];
      progress: number;
    }>(`/my/courses/${courseId}`, { token });
  }

  // Lessons
  async getLesson(lessonId: string, token: string) {
    return this.request<import("./types").Lesson>(`/lessons/${lessonId}`, {
      token,
    });
  }

  async markLessonViewed(lessonId: string, token: string) {
    return this.request<{ message: string }>(`/lessons/${lessonId}/view`, {
      method: "POST",
      token,
    });
  }

  // Homework
  async submitHomework(
    homeworkId: number,
    data: { text?: string; file: string },
    token: string
  ) {
    return this.request<import("./types").HomeworkSubmission>(
      `/homeworks/${homeworkId}/submit`,
      {
        method: "POST",
        body: JSON.stringify(data),
        token,
      }
    );
  }

  async getMySubmissions(token: string) {
    return this.request<import("./types").HomeworkSubmission[]>(
      "/my/submissions",
      { token }
    );
  }

  // Exams
  async getSectionExams(sectionId: number, token: string) {
    return this.request<import("./types").Exam[]>(
      `/exams/section/${sectionId}`,
      { token }
    );
  }

  async submitExam(
    sectionId: number,
    answers: Record<number, string>,
    token: string
  ) {
    return this.request<import("./types").ExamResult>(
      `/exams/section/${sectionId}/submit`,
      {
        method: "POST",
        body: JSON.stringify({ answers }),
        token,
      }
    );
  }

  async getMyExamResults(token: string) {
    return this.request<import("./types").ExamResult[]>("/my/exam-results", {
      token,
    });
  }

  // Ratings
  async getCourseRatings(courseId: string) {
    return this.request<import("./types").Rating[]>(
      `/ratings/course/${courseId}`
    );
  }

  async submitRating(
    courseId: string,
    data: { rate: number; comment: string },
    token: string
  ) {
    return this.request<import("./types").Rating>(`/ratings`, {
      method: "POST",
      body: JSON.stringify({ courseId, ...data }),
      token,
    });
  }

  // Questions
  async askQuestion(
    courseId: string,
    data: { text: string; file?: string },
    token: string
  ) {
    return this.request<import("./types").Question>(`/questions`, {
      method: "POST",
      body: JSON.stringify({ courseId, ...data }),
      token,
    });
  }

  async getMyQuestions(token: string) {
    return this.request<import("./types").Question[]>("/my/questions", {
      token,
    });
  }

  // Profile
  async getProfile(token: string) {
    return this.request<import("./types").User>("/my/profile", { token });
  }

  async updateProfile(
    data: { fullName?: string; image?: string },
    token: string
  ) {
    return this.request<import("./types").User>("/my/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
      token,
    });
  }

  // Contact
  async sendContact(data: { fullName: string; phone: string; message: string }) {
    return this.request<{ message: string }>("/contact", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Payments
  async purchaseCourse(
    courseId: string,
    paymentMethod: "PAYME" | "CLICK",
    token: string
  ) {
    return this.request<{ redirectUrl: string }>("/payment/checkout", {
      method: "POST",
      body: JSON.stringify({ courseId, paymentMethod }),
      token,
    });
  }
}

export const api = new ApiClient(API_BASE_URL);

// SWR fetcher
export const fetcher = (url: string) =>
  fetch(`${API_BASE_URL}${url}`).then((res) => res.json());

export const authFetcher = (url: string, token: string) =>
  fetch(`${API_BASE_URL}${url}`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then((res) => res.json());
