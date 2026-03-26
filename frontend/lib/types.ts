export type UserRole =
  | "SUPERADMIN"
  | "ADMIN"
  | "MENTOR"
  | "ASSISTANT"
  | "STUDENT";

export type CourseLevel =
  | "BEGINNER"
  | "PRE_INTERMEDIATE"
  | "INTERMEDIATE"
  | "UPPER_INTERMEDIATE"
  | "ADVANCED";

export type HomeworkSubStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface User {
  id: number;
  phone: string;
  fullName: string;
  image: string | null;
  role: UserRole;
  createdAt: string;
  mentorProfile?: MentorProfile;
}

export interface MentorProfile {
  id: number;
  about: string | null;
  job: string | null;
  experience: number;
  telegram: string | null;
  instagram: string | null;
  linkedin: string | null;
  facebook: string | null;
  github: string | null;
  website: string | null;
}

export interface CourseCategory {
  id: number;
  name: string;
  createdAt: string;
  _count?: {
    courses: number;
  };
}

export interface Course {
  id: string;
  name: string;
  about: string;
  price: number;
  banner: string;
  introVideo: string | null;
  level: CourseLevel;
  published: boolean;
  categoryId: number;
  mentorId: number;
  createdAt: string;
  updatedAt: string;
  category?: CourseCategory;
  mentor?: User;
  _count?: {
    sections: number;
    purchasedBy: number;
    ratings: number;
  };
  averageRating?: number;
}

export interface LessonSection {
  id: number;
  name: string;
  courseId: string;
  createdAt: string;
  lessons?: Lesson[];
  _count?: {
    lessons: number;
    exams: number;
  };
}

export interface Lesson {
  id: string;
  name: string;
  about: string;
  video: string;
  sectionId: number;
  createdAt: string;
  updatedAt: string;
  files?: LessonFile[];
  homework?: Homework;
  viewed?: boolean;
}

export interface LessonFile {
  id: number;
  file: string;
  note: string | null;
  lessonId: string;
}

export interface Homework {
  id: number;
  task: string;
  file: string | null;
  lessonId: string;
}

export interface HomeworkSubmission {
  id: number;
  text: string | null;
  file: string;
  reason: string | null;
  status: HomeworkSubStatus;
  homeworkId: number;
  userId: number;
  createdAt: string;
  user?: User;
}

export interface Exam {
  id: number;
  question: string;
  variantA: string;
  variantB: string;
  variantC: string;
  variantD: string;
  answer: "variantA" | "variantB" | "variantC" | "variantD";
  sectionId: number;
}

export interface ExamResult {
  id: number;
  sectionId: number;
  userId: number;
  passed: boolean;
  corrects: number;
  wrongs: number;
  createdAt: string;
}

export interface Rating {
  id: number;
  rate: number;
  comment: string;
  courseId: string;
  userId: number;
  createdAt: string;
  user?: User;
}

export interface Question {
  id: number;
  userId: number;
  courseId: string;
  text: string;
  file: string | null;
  read: boolean;
  createdAt: string;
  user?: User;
  answer?: QuestionAnswer;
}

export interface QuestionAnswer {
  id: number;
  questionId: number;
  userId: number;
  text: string;
  file: string | null;
  createdAt: string;
  user?: User;
}

export interface PurchasedCourse {
  id: number;
  courseId: string;
  userId: number;
  amount: number;
  paidVia: "PAYME" | "CLICK" | "CASH";
  purchasedAt: string;
  course?: Course;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
