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
      ...options.headers,
    };

    // Only set Content-Type for non-FormData requests
    if (!(options.body instanceof FormData)) {
      (headers as Record<string, string>)["Content-Type"] = "application/json";
    }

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

  // ==================== AUTH ====================
  async sendRegisterOtp(phone: string) {
    return this.request<{ message: string }>("/auth/register/otp", {
      method: "POST",
      body: JSON.stringify({ phone }),
    });
  }

  async register(data: { phone: string; password: string; fullName: string; code: string }) {
    return this.request<{ accessToken: string; refreshToken: string; user: import("./types").User }>(
      "/auth/register",
      { method: "POST", body: JSON.stringify(data) }
    );
  }

  async login(phone: string, password: string) {
    return this.request<{ accessToken: string; refreshToken: string; user: import("./types").User }>(
      "/auth/login",
      { method: "POST", body: JSON.stringify({ phone, password }) }
    );
  }

  async refreshToken(token: string) {
    return this.request<{ accessToken: string; refreshToken: string }>(
      "/auth/refresh-token",
      { method: "POST", body: JSON.stringify({ token }) }
    );
  }

  async sendResetPasswordOtp(phone: string) {
    return this.request<{ message: string }>("/auth/reset-password/otp", {
      method: "POST",
      body: JSON.stringify({ phone }),
    });
  }

  async resetPassword(data: { phone: string; code: string; newPassword: string }) {
    return this.request<{ message: string }>("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async logout(token: string) {
    return this.request<{ message: string }>("/auth/logout", {
      method: "POST",
      token,
    });
  }

  // ==================== COURSES (PUBLIC) ====================
  async getCourses(params?: {
    offset?: number;
    limit?: number;
    categoryId?: number;
    level?: string;
    search?: string;
    published?: boolean;
  }) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.categoryId) searchParams.set("categoryId", params.categoryId.toString());
    if (params?.level) searchParams.set("level", params.level);
    if (params?.search) searchParams.set("search", params.search);
    if (params?.published !== undefined) searchParams.set("published", params.published.toString());

    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Course>>(
      `/courses${query ? `?${query}` : ""}`
    );
  }

  async getSingleCourse(id: string) {
    return this.request<import("./types").Course>(`/courses/single/${id}`);
  }

  // ==================== COURSES (AUTH REQUIRED) ====================
  async getAllCoursesAdmin(params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Course>>(
      `/courses/all${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getMyCourses(params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Course>>(
      `/courses/my${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async createCourse(data: FormData, token: string) {
    return this.request<import("./types").Course>("/courses/create", {
      method: "POST",
      body: data,
      token,
    });
  }

  async updateCourse(id: string, data: FormData, token: string) {
    return this.request<import("./types").Course>(`/courses/update/${id}`, {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async deleteCourse(id: string, token: string) {
    return this.request<{ message: string }>(`/courses/delete/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async publishCourse(id: string, token: string) {
    return this.request<import("./types").Course>(`/courses/publish/${id}`, {
      method: "POST",
      token,
    });
  }

  async unpublishCourse(id: string, token: string) {
    return this.request<import("./types").Course>(`/courses/unpublish/${id}`, {
      method: "POST",
      token,
    });
  }

  async getOneFullCourse(id: string, token: string) {
    return this.request<import("./types").Course>(`/courses/single-full/${id}`, { token });
  }

  async assignAssistant(courseId: string, userId: number, token: string) {
    return this.request<{ message: string }>("/courses/assign-assistant", {
      method: "POST",
      body: JSON.stringify({ courseId, userId }),
      token,
    });
  }

  async unassignAssistant(courseId: string, userId: number, token: string) {
    return this.request<{ message: string }>("/courses/unassign-assistant", {
      method: "POST",
      body: JSON.stringify({ courseId, userId }),
      token,
    });
  }

  async getCourseAssistants(courseId: string, token: string) {
    return this.request<import("./types").User[]>(`/courses/${courseId}/assistants`, { token });
  }

  // ==================== COURSE CATEGORIES ====================
  async getCategories(params?: { offset?: number; limit?: number }) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").CourseCategory>>(
      `/course-category/all${query ? `?${query}` : ""}`
    );
  }

  async getSingleCategory(id: number) {
    return this.request<import("./types").CourseCategory>(`/course-category/single/${id}`);
  }

  async createCategory(name: string, token: string) {
    return this.request<import("./types").CourseCategory>("/course-category", {
      method: "POST",
      body: JSON.stringify({ name }),
      token,
    });
  }

  async updateCategory(id: number, name: string, token: string) {
    return this.request<import("./types").CourseCategory>(`/course-category/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name }),
      token,
    });
  }

  async deleteCategory(id: number, token: string) {
    return this.request<{ message: string }>(`/course-category/${id}`, {
      method: "DELETE",
      token,
    });
  }

  // ==================== LESSON SECTIONS ====================
  async getLessonSections(courseId: string, params?: { offset?: number; limit?: number; include_lessons?: boolean }) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.include_lessons) searchParams.set("include_lessons", "true");
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").LessonSection>>(
      `/lesson-group/all/${courseId}${query ? `?${query}` : ""}`
    );
  }

  async getMineLessonSections(courseId: string, params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    searchParams.set("include_lessons", "true");
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").LessonSection>>(
      `/lesson-group/mine-all/${courseId}${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async createLessonSection(data: { name: string; courseId: string }, token: string) {
    return this.request<import("./types").LessonSection>("/lesson-group", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async updateLessonSection(id: number, name: string, token: string) {
    return this.request<import("./types").LessonSection>(`/lesson-group/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name }),
      token,
    });
  }

  async deleteLessonSection(id: number, token: string) {
    return this.request<{ message: string }>(`/lesson-group/${id}`, {
      method: "DELETE",
      token,
    });
  }

  // ==================== LESSONS ====================
  async createLesson(data: FormData, token: string) {
    return this.request<import("./types").Lesson>("/lessons/create", {
      method: "POST",
      body: data,
      token,
    });
  }

  async updateLesson(id: string, data: FormData, token: string) {
    return this.request<import("./types").Lesson>(`/lessons/${id}`, {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async deleteLesson(id: string, token: string) {
    return this.request<{ message: string }>(`/lessons/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async getLessonDetail(id: string, token: string) {
    return this.request<import("./types").Lesson>(`/lessons/detail/${id}`, { token });
  }

  async getLessonSingle(lessonId: string, token: string) {
    return this.request<import("./types").Lesson>(`/lessons/single/${lessonId}`, { token });
  }

  async updateLessonView(lessonId: string, view: boolean, token: string) {
    return this.request<{ message: string }>(`/lessons/view/${lessonId}`, {
      method: "PUT",
      body: JSON.stringify({ view }),
      token,
    });
  }

  // ==================== LESSON FILES ====================
  async createLessonFiles(data: FormData, token: string) {
    return this.request<import("./types").LessonFile[]>("/lesson-files", {
      method: "POST",
      body: data,
      token,
    });
  }

  async deleteLessonFile(id: number, token: string) {
    return this.request<{ message: string }>(`/lesson-files/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async getLessonFiles(lessonId: string, token: string) {
    return this.request<import("./types").LessonFile[]>(`/lesson-files/lesson/${lessonId}`, { token });
  }

  // ==================== HOMEWORK ====================
  async createHomework(data: FormData, token: string) {
    return this.request<import("./types").Homework>("/homework/create", {
      method: "POST",
      body: data,
      token,
    });
  }

  async updateHomework(id: number, data: FormData, token: string) {
    return this.request<import("./types").Homework>(`/homework/update/${id}`, {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async deleteHomework(id: number, token: string) {
    return this.request<{ message: string }>(`/homework/delete/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async getHomeworksByCourse(courseId: string, params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Homework>>(
      `/homework/course/${courseId}${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getHomeworkDetail(id: number, token: string) {
    return this.request<import("./types").Homework>(`/homework/detail/${id}`, { token });
  }

  async submitHomework(lessonId: string, data: FormData, token: string) {
    return this.request<import("./types").HomeworkSubmission>(`/homework/submission/submit/${lessonId}`, {
      method: "POST",
      body: data,
      token,
    });
  }

  async getMySubmission(lessonId: string, token: string) {
    return this.request<import("./types").HomeworkSubmission>(`/homework/submission/mine/${lessonId}`, { token });
  }

  async getAllSubmissions(params: { offset?: number; limit?: number; status?: string; courseId?: string }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.status) searchParams.set("status", params.status);
    if (params?.courseId) searchParams.set("courseId", params.courseId);
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").HomeworkSubmission>>(
      `/homework/submissions/all${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getSubmissionById(id: number, token: string) {
    return this.request<import("./types").HomeworkSubmission>(`/homework/submissions/single/${id}`, { token });
  }

  async checkSubmission(data: { submissionId: number; status: string; reason?: string }, token: string) {
    return this.request<import("./types").HomeworkSubmission>("/homework/submission/check", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  // ==================== EXAMS ====================
  async createExam(data: import("./types").CreateExamDto, token: string) {
    return this.request<import("./types").Exam>("/exams/create", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async createManyExams(data: { sectionId: number; exams: import("./types").CreateExamDto[] }, token: string) {
    return this.request<import("./types").Exam[]>("/exams/create/many", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async getExamsForStudent(lessonGroupId: number, token: string) {
    return this.request<import("./types").Exam[]>(`/exams/lesson-group/${lessonGroupId}`, { token });
  }

  async getExamsForMentor(sectionId: number, token: string) {
    return this.request<import("./types").Exam[]>(`/exams/lesson-group/details/${sectionId}`, { token });
  }

  async getExamDetail(id: number, token: string) {
    return this.request<import("./types").Exam>(`/exams/detail/${id}`, { token });
  }

  async updateExam(id: number, data: Partial<import("./types").CreateExamDto>, token: string) {
    return this.request<import("./types").Exam>(`/exams/update/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
      token,
    });
  }

  async deleteExam(id: number, token: string) {
    return this.request<{ message: string }>(`/exams/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async passExam(data: { sectionId: number; answers: { examId: number; answer: string }[] }, token: string) {
    return this.request<import("./types").ExamResult>("/exams/pass", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async getAllExamResults(params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").ExamResult>>(
      `/exams/results${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getLessonGroupExamResults(sectionId: number, params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").ExamResult>>(
      `/exams/results/lesson-group/${sectionId}${query ? `?${query}` : ""}`,
      { token }
    );
  }

  // ==================== QUESTIONS ====================
  async createQuestion(courseId: string, data: FormData, token: string) {
    return this.request<import("./types").Question>(`/questions/create/${courseId}`, {
      method: "POST",
      body: data,
      token,
    });
  }

  async updateQuestion(id: number, data: FormData, token: string) {
    return this.request<import("./types").Question>(`/questions/update/${id}`, {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async deleteQuestion(id: number, token: string) {
    return this.request<{ message: string }>(`/questions/delete/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async getMyQuestions(params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Question>>(
      `/questions/mine${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getQuestionsByCourse(courseId: string, params: { offset?: number; limit?: number }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Question>>(
      `/questions/course/${courseId}${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getQuestionById(id: number, token: string) {
    return this.request<import("./types").Question>(`/questions/single/${id}`, { token });
  }

  async markQuestionAsRead(id: number, token: string) {
    return this.request<import("./types").Question>(`/questions/read/${id}`, {
      method: "POST",
      token,
    });
  }

  async answerQuestion(questionId: number, data: FormData, token: string) {
    return this.request<import("./types").QuestionAnswer>(`/questions/answer/${questionId}`, {
      method: "POST",
      body: data,
      token,
    });
  }

  async updateAnswer(answerId: number, data: FormData, token: string) {
    return this.request<import("./types").QuestionAnswer>(`/questions/answer/${answerId}`, {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async deleteAnswer(answerId: number, token: string) {
    return this.request<{ message: string }>(`/questions/answer/delete/${answerId}`, {
      method: "DELETE",
      token,
    });
  }

  // ==================== RATINGS ====================
  async createRating(data: { courseId: string; rate: number; comment: string }, token: string) {
    return this.request<import("./types").Rating>("/course-rating", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async deleteRating(id: number, token: string) {
    return this.request<{ message: string }>(`/course-rating/${id}`, {
      method: "DELETE",
      token,
    });
  }

  async getCourseRatings(courseId: string, params?: { offset?: number; limit?: number }) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").Rating>>(
      `/course-rating/list/${courseId}${query ? `?${query}` : ""}`
    );
  }

  async getLatestRatings() {
    return this.request<import("./types").Rating[]>("/course-rating/latest");
  }

  // ==================== PURCHASED COURSES ====================
  async getMyPurchasedCourses(token: string) {
    return this.request<import("./types").PurchasedCourse[]>("/purchased-courses/mine", { token });
  }

  async getMyPurchasedCourse(courseId: string, token: string) {
    return this.request<import("./types").PurchasedCourse>(`/purchased-courses/mine/${courseId}`, { token });
  }

  async purchaseCourse(data: { courseId: string; paidVia: "PAYME" | "CLICK" | "CASH" }, token: string) {
    return this.request<import("./types").PurchasedCourse>("/purchased-courses/purchase", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async getCourseStudents(courseId: string, token: string) {
    return this.request<import("./types").User[]>(`/purchased-courses/course/${courseId}/students`, { token });
  }

  async createPurchaseAdmin(data: { courseId: string; userId: number; amount: number; paidVia: string }, token: string) {
    return this.request<import("./types").PurchasedCourse>("/purchased-courses/create", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  // ==================== PAYMENT ====================
  async checkout(data: { courseId: string; paidVia: "PAYME" | "CLICK" }, token: string) {
    return this.request<{ paymentUrl: string }>("/payment/checkout", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  // ==================== PROFILE (MY) ====================
  async getProfile(token: string) {
    return this.request<import("./types").User>("/my/profile", { token });
  }

  async updateProfile(data: FormData, token: string) {
    return this.request<import("./types").User>("/my/profile", {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async getLastActivity(token: string) {
    return this.request<import("./types").LastActivity>("/my/last-activity", { token });
  }

  async updateLastActivity(data: { courseId?: string; sectionId?: number; lessonId?: string; url?: string }, token: string) {
    return this.request<import("./types").LastActivity>("/my/last-activity", {
      method: "PATCH",
      body: JSON.stringify(data),
      token,
    });
  }

  async updatePhone(data: { phone: string; code: string }, token: string) {
    return this.request<{ message: string }>("/my/phone/update", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async updatePassword(data: { currentPassword: string; newPassword: string }, token: string) {
    return this.request<{ message: string }>("/my/password/update", {
      method: "PATCH",
      body: JSON.stringify(data),
      token,
    });
  }

  async updateMentorProfile(data: import("./types").UpdateMentorProfileDto, token: string) {
    return this.request<import("./types").MentorProfile>("/my/mentor-profile", {
      method: "PATCH",
      body: JSON.stringify(data),
      token,
    });
  }

  // ==================== USERS ====================
  async getMentors(params?: { offset?: number; limit?: number }) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").User>>(
      `/users/mentors${query ? `?${query}` : ""}`
    );
  }

  async getMentorById(id: number) {
    return this.request<import("./types").User>(`/users/mentors/${id}`);
  }

  async getAllUsers(params: { offset?: number; limit?: number; role?: string; search?: string }, token: string) {
    const searchParams = new URLSearchParams();
    if (params?.offset) searchParams.set("offset", params.offset.toString());
    if (params?.limit) searchParams.set("limit", params.limit.toString());
    if (params?.role) searchParams.set("role", params.role);
    if (params?.search) searchParams.set("search", params.search);
    const query = searchParams.toString();
    return this.request<import("./types").PaginatedResponse<import("./types").User>>(
      `/users${query ? `?${query}` : ""}`,
      { token }
    );
  }

  async getUserById(id: number, token: string) {
    return this.request<import("./types").User>(`/users/single/${id}`, { token });
  }

  async getUserByPhone(phone: string, token: string) {
    return this.request<import("./types").User>(`/users/by-phone/${phone}`, { token });
  }

  async createAdmin(data: { phone: string; password: string; fullName: string }, token: string) {
    return this.request<import("./types").User>("/users/create/admin", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  async createMentor(data: FormData, token: string) {
    return this.request<import("./types").User>("/users/create/mentor", {
      method: "POST",
      body: data,
      token,
    });
  }

  async createAssistant(data: FormData, token: string) {
    return this.request<import("./types").User>("/users/create/assistant", {
      method: "POST",
      body: data,
      token,
    });
  }

  async updateMentor(id: number, data: FormData, token: string) {
    return this.request<import("./types").User>(`/users/update/mentor/${id}`, {
      method: "PATCH",
      body: data,
      token,
    });
  }

  async deleteUser(id: number, token: string) {
    return this.request<{ message: string }>(`/users/${id}`, {
      method: "DELETE",
      token,
    });
  }

  // ==================== ADMIN ====================
  async getAdminUsers(token: string) {
    return this.request<import("./types").User[]>("/admin/users", { token });
  }

  async changeUserRole(data: { userId: number; role: string }, token: string) {
    return this.request<import("./types").User>("/admin/change-role", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    });
  }

  // ==================== CONTACT ====================
  async sendContact(data: { fullName: string; phone: string; message: string }) {
    return this.request<{ message: string }>("/contact", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // ==================== FILES ====================
  getPublicFileUrl(filename: string) {
    return `${this.baseUrl}/files/publics/${filename}`;
  }

  getPrivateLessonFileUrl(lessonId: string, filename: string) {
    return `${this.baseUrl}/files/private/lesson-file/${lessonId}/${filename}`;
  }

  getPrivateVideoUrl(lessonId: string, filename: string) {
    return `${this.baseUrl}/files/private/video/${lessonId}/${filename}`;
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
