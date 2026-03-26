"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Search,
  Filter,
  MoreHorizontal,
  UserPlus,
  Mail,
  Phone,
  Shield,
  Calendar,
} from "lucide-react";

const roleColors: Record<string, string> = {
  SUPERADMIN: "bg-red-500/10 text-red-500",
  ADMIN: "bg-purple-500/10 text-purple-500",
  MENTOR: "bg-blue-500/10 text-blue-500",
  ASSISTANT: "bg-emerald-500/10 text-emerald-500",
  STUDENT: "bg-muted text-muted-foreground",
};

const roleLabels: Record<string, string> = {
  SUPERADMIN: "Super Admin",
  ADMIN: "Admin",
  MENTOR: "Mentor",
  ASSISTANT: "Assistent",
  STUDENT: "O'quvchi",
};

// Mock users
const mockUsers = [
  {
    id: 1,
    fullName: "Sardor Tursunov",
    phone: "+998901234567",
    role: "STUDENT",
    createdAt: "2025-01-15",
    coursesCount: 3,
    status: "active",
  },
  {
    id: 2,
    fullName: "Abdulloh Rahimov",
    phone: "+998901234568",
    role: "MENTOR",
    createdAt: "2024-06-10",
    coursesCount: 4,
    status: "active",
  },
  {
    id: 3,
    fullName: "Madina Karimova",
    phone: "+998901234569",
    role: "STUDENT",
    createdAt: "2025-02-20",
    coursesCount: 2,
    status: "active",
  },
  {
    id: 4,
    fullName: "Jasur Karimov",
    phone: "+998901234570",
    role: "MENTOR",
    createdAt: "2024-08-05",
    coursesCount: 3,
    status: "active",
  },
  {
    id: 5,
    fullName: "Nilufar Saidova",
    phone: "+998901234571",
    role: "ASSISTANT",
    createdAt: "2024-12-01",
    coursesCount: 2,
    status: "active",
  },
  {
    id: 6,
    fullName: "Bekzod Alimov",
    phone: "+998901234572",
    role: "STUDENT",
    createdAt: "2025-03-10",
    coursesCount: 1,
    status: "inactive",
  },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.phone.includes(search);
    const matchesRole = !selectedRole || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const stats = {
    total: mockUsers.length,
    students: mockUsers.filter((u) => u.role === "STUDENT").length,
    mentors: mockUsers.filter((u) => u.role === "MENTOR").length,
    admins: mockUsers.filter((u) =>
      ["ADMIN", "SUPERADMIN"].includes(u.role)
    ).length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Foydalanuvchilar
          </h1>
          <p className="text-muted-foreground mt-1">
            Barcha foydalanuvchilarni boshqaring
          </p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Yangi foydalanuvchi
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Jami foydalanuvchilar</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{stats.students}</p>
            <p className="text-sm text-muted-foreground">O&apos;quvchilar</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{stats.mentors}</p>
            <p className="text-sm text-muted-foreground">Mentorlar</p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{stats.admins}</p>
            <p className="text-sm text-muted-foreground">Adminlar</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-border">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Qidirish..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedRole === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedRole(null)}
              >
                Barchasi
              </Button>
              {["STUDENT", "MENTOR", "ASSISTANT", "ADMIN"].map((role) => (
                <Button
                  key={role}
                  variant={selectedRole === role ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedRole(role)}
                >
                  {roleLabels[role]}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Foydalanuvchi
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Telefon
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Rol
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Kurslar
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                    Ro&apos;yxatdan o&apos;tgan
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                    Amal
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border last:border-0">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {user.fullName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">
                            {user.fullName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ID: {user.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {user.phone}
                      </div>
                    </td>
                    <td className="py-4">
                      <Badge className={roleColors[user.role]}>
                        {roleLabels[user.role]}
                      </Badge>
                    </td>
                    <td className="py-4 text-foreground">{user.coursesCount}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {user.createdAt}
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">Foydalanuvchi topilmadi</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
