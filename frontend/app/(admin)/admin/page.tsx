"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  ShoppingCart,
  MessageSquare,
} from "lucide-react";

// Mock data
const stats = [
  {
    title: "Jami foydalanuvchilar",
    value: "12,458",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Faol kurslar",
    value: "48",
    change: "+3",
    trend: "up",
    icon: BookOpen,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Oylik daromad",
    value: "45.2M",
    change: "+18%",
    trend: "up",
    icon: DollarSign,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    title: "Konversiya",
    value: "3.2%",
    change: "-0.3%",
    trend: "down",
    icon: TrendingUp,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
];

const recentPurchases = [
  {
    id: 1,
    user: "Sardor Tursunov",
    course: "React.js Kursi",
    amount: "500,000",
    time: "5 daqiqa oldin",
  },
  {
    id: 2,
    user: "Madina Karimova",
    course: "UI/UX Dizayn",
    amount: "400,000",
    time: "15 daqiqa oldin",
  },
  {
    id: 3,
    user: "Bekzod Alimov",
    course: "Node.js Backend",
    amount: "600,000",
    time: "32 daqiqa oldin",
  },
  {
    id: 4,
    user: "Nilufar Saidova",
    course: "Python Dasturlash",
    amount: "450,000",
    time: "1 soat oldin",
  },
];

const pendingTasks = [
  {
    id: 1,
    type: "homework",
    title: "12 ta vazifa tekshirish kutilmoqda",
    course: "React.js",
  },
  {
    id: 2,
    type: "message",
    title: "8 ta yangi xabar",
    course: "Turli kurslar",
  },
  {
    id: 3,
    type: "review",
    title: "5 ta yangi izoh moderatsiyaga",
    course: "Barcha kurslar",
  },
];

const topCourses = [
  { name: "React.js - Frontend", students: 245, revenue: "122.5M" },
  { name: "Node.js - Backend", students: 189, revenue: "113.4M" },
  { name: "UI/UX Dizayn", students: 312, revenue: "124.8M" },
  { name: "Python Dasturlash", students: 178, revenue: "80.1M" },
  { name: "Flutter Mobile", students: 156, revenue: "109.2M" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Platformaning umumiy ko&apos;rinishi
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">Hisobot yuklab olish</Button>
          <Link href="/admin/courses/new">
            <Button>Yangi kurs qo&apos;shish</Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
                    stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent purchases */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">So&apos;nggi sotuvlar</CardTitle>
              <Link href="/admin/purchases">
                <Button variant="ghost" size="sm" className="group">
                  Barchasi
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPurchases.map((purchase) => (
                  <div
                    key={purchase.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {purchase.user.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">
                          {purchase.user}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {purchase.course}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        {purchase.amount} so&apos;m
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {purchase.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending tasks */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Kutilayotgan vazifalar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 rounded-lg border border-border p-4"
                >
                  <div
                    className={`rounded-lg p-2 ${
                      task.type === "homework"
                        ? "bg-primary/10"
                        : task.type === "message"
                        ? "bg-emerald-500/10"
                        : "bg-amber-500/10"
                    }`}
                  >
                    {task.type === "homework" ? (
                      <Eye className="h-4 w-4 text-primary" />
                    ) : task.type === "message" ? (
                      <MessageSquare className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <ShoppingCart className="h-4 w-4 text-amber-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {task.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {task.course}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top courses */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Eng mashhur kurslar</CardTitle>
          <Link href="/admin/courses">
            <Button variant="ghost" size="sm" className="group">
              Barcha kurslar
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Kurs nomi
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    O&apos;quvchilar
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Daromad
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                    Amal
                  </th>
                </tr>
              </thead>
              <tbody>
                {topCourses.map((course, index) => (
                  <tr key={index} className="border-b border-border last:border-0">
                    <td className="py-4">
                      <p className="font-medium text-foreground">{course.name}</p>
                    </td>
                    <td className="py-4">
                      <Badge variant="secondary">{course.students}</Badge>
                    </td>
                    <td className="py-4 text-foreground">{course.revenue} so&apos;m</td>
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm">
                        Ko&apos;rish
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
