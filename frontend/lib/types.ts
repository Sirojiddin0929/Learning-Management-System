// Enums
export type UserRole = "SUPERADMIN" | "ADMIN" | "MENTOR" | "ASSISTANT" | "STUDENT";
export type CourseLevel = "BEGINNER" | "PRE_INTERMEDIATE" | "INTERMEDIATE" | "UPPER_INTERMEDIATE" | "ADVANCED";
export type PaidVia = "PAYME" | "CLICK" | "CASH";
export type HomeworkSubStatus = "PENDING" | "APPROVED" | "REJECTED";
export type ExamAnswer = "variantA" | "variantB" | "variantC" | "variantD";

// User
export interface User {
  id: number;
  phone: string;
  role: UserRole;
  fullName: string;
  image: string | null;
  createdAt: string;
  updatedAt?: string;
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
  userId: number;
}

export interface UpdateMentorProfileDto {
  about?: string;
  job?: string;
  experience?: number;
  telegram?: string;
  instagram?: string;
  linkedin?: string;
  facebook?: string;
  github?: string;
  website?: string;
}

// Course Category
export interface CourseCategory {
  id: number;
  name: string;
  createdAt: string;
  _count?: {
    courses: number;
  };
}

// Course
export interface Course {
  id: string;
  name: string;
  about: string;
  price: number | string;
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
  sections?: LessonSection[];
  ratings?: Rating[];
  _count?: {
    ratings: number;
    purchasedBy: number;
    sections: number;
  };
  averageRating?: number;
}

// Assigned Course
export interface AssignedCourse {
  userId: number;
  courseId: string;
  createdAt: string;
  user?: User;
  course?: Course;
}

// Purchased Course
export interface PurchasedCourse {
  id: number;
  courseId: string;
  userId: number;
  amount: number | string;
  paidVia: PaidVia;
  purchasedAt: string;
  course?: Course;
  user?: User;
}

// Rating
export interface Rating {
  id: number;
  rate: number;
  comment: string;
  courseId: string;
  userId: number;
  createdAt: string;
  course?: Course;
  user?: User;
}

// Last Activity
export interface LastActivity {
  id: number;
  userId: number;
  courseId: string | null;
  sectionId: number | null;
  lessonId: string | null;
  url: string | null;
  updatedAt: string;
  course?: Course;
  section?: LessonSection;
  lesson?: Lesson;
}

// Lesson Section
export interface LessonSection {
  id: number;
  name: string;
  courseId: string;
  createdAt: string;
  lessons?: Lesson[];
  exams?: Exam[];
  _count?: {
    lessons: number;
    exams: number;
  };
  // For student view
  completedLessons?: number;
  totalLessons?: number;
  hasExam?: boolean;
  examPassed?: boolean;
}

// Lesson
export interface Lesson {
  id: string;
  name: string;
  about: string;
  video: string;
  sectionId: number;
  createdAt: string;
  updatedAt: string;
  section?: LessonSection;
  files?: LessonFile[];
  homework?: Homework;
  // For student view
  viewed?: boolean;
  lessonView?: LessonView;
}

// Lesson View
export interface LessonView {
  userId: number;
  lessonId: string;
  view: boolean;
}

// Lesson File
export interface LessonFile {
  id: number;
  file: string;
  note: string | null;
  lessonId: string;
  createdAt?: string;
}

// Homework
export interface Homework {
  id: number;
  task: string;
  file: string | null;
  lessonId: string;
  createdAt: string;
  updatedAt: string;
  lesson?: Lesson;
  submissions?: HomeworkSubmission[];
}

// Homework Submission
export interface HomeworkSubmission {
  id: number;
  text: string | null;
  file: string;
  reason: string | null;
  status: HomeworkSubStatus;
  homeworkId: number;
  userId: number;
  createdAt: string;
  updatedAt: string;
  homework?: Homework;
  user?: User;
}

// Exam
export interface Exam {
  id: number;
  question: string;
  variantA: string;
  variantB: string;
  variantC: string;
  variantD: string;
  answer?: ExamAnswer; // Hidden for students
  sectionId: number;
  createdAt: string;
  section?: LessonSection;
}

export interface CreateExamDto {
  question: string;
  variantA: string;
  variantB: string;
  variantC: string;
  variantD: string;
  answer: ExamAnswer;
  sectionId: number;
}

// Exam Result
export interface ExamResult {
  id: number;
  sectionId: number;
  userId: number;
  passed: boolean;
  corrects: number;
  wrongs: number;
  createdAt: string;
  section?: LessonSection;
  user?: User;
}

// Question
export interface Question {
  id: number;
  userId: number;
  courseId: string;
  text: string;
  file: string | null;
  read: boolean;
  readAt: string | null;
  createdAt: string;
  updatedAt: string;
  user?: User;
  course?: Course;
  answer?: QuestionAnswer;
}

// Question Answer
export interface QuestionAnswer {
  id: number;
  questionId: number;
  userId: number;
  text: string;
  file: string | null;
  createdAt: string;
  updatedAt: string;
  question?: Question;
  user?: User;
}

// OTP
export interface Otp {
  id: number;
  phone: string;
  code: string;
  expiresAt: string;
  createdAt: string;
}

// Contact
export interface Contact {
  id: number;
  fullName: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// Paginated Response
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  offset: number;
  limit: number;
}

// Auth Response
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// API Response
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

// Course Level Labels (Uzbek)
export const CourseLevelLabels: Record<CourseLevel, string> = {
  BEGINNER: "Boshlang'ich",
  PRE_INTERMEDIATE: "O'rta-boshlang'ich",
  INTERMEDIATE: "O'rta",
  UPPER_INTERMEDIATE: "Yuqori-o'rta",
  ADVANCED: "Ilg'or",
};

// User Role Labels (Uzbek)
export const UserRoleLabels: Record<UserRole, string> = {
  SUPERADMIN: "Super Admin",
  ADMIN: "Admin",
  MENTOR: "Mentor",
  ASSISTANT: "Assistent",
  STUDENT: "O'quvchi",
};

// Homework Status Labels (Uzbek)
export const HomeworkStatusLabels: Record<HomeworkSubStatus, string> = {
  PENDING: "Kutilmoqda",
  APPROVED: "Qabul qilindi",
  REJECTED: "Rad etildi",
};

// Payment Method Labels (Uzbek)
export const PaymentMethodLabels: Record<PaidVia, string> = {
  PAYME: "Payme",
  CLICK: "Click",
  CASH: "Naqd pul",
};
