"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Camera,
  Save,
  Shield,
  BookOpen,
  Award,
  Clock,
} from "lucide-react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "Sirojiddin",
    lastName: "Toshpulatov",
    email: "sirojiddin@example.com",
    phone: "+998 90 123 45 67",
    bio: "Frontend dasturchiman va yangi texnologiyalarni o'rganishni yaxshi ko'raman.",
    avatar: "",
  });

  const stats = [
    {
      label: "Tugallangan kurslar",
      value: "12",
      icon: BookOpen,
      color: "text-emerald-600",
    },
    {
      label: "Olingan sertifikatlar",
      value: "8",
      icon: Award,
      color: "text-amber-600",
    },
    {
      label: "O'qish vaqti",
      value: "156 soat",
      icon: Clock,
      color: "text-blue-600",
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // API call to save profile
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Mening profilim</h1>
        <p className="text-muted-foreground">
          Shaxsiy ma&apos;lumotlaringizni boshqaring
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={profile.avatar} />
                  <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                    {profile.firstName[0]}
                    {profile.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-foreground">
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="text-sm text-muted-foreground">{profile.email}</p>
              <Badge className="mt-2" variant="secondary">
                <Shield className="mr-1 h-3 w-3" />
                O&apos;quvchi
              </Badge>
              <p className="mt-4 text-sm text-muted-foreground">{profile.bio}</p>
            </div>

            <div className="mt-6 space-y-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
                >
                  <div className="flex items-center gap-2">
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    <span className="text-sm text-muted-foreground">
                      {stat.label}
                    </span>
                  </div>
                  <span className="font-semibold text-foreground">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Edit Form */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Shaxsiy ma&apos;lumotlar
            </CardTitle>
            {!isEditing ? (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                Tahrirlash
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Bekor qilish
                </Button>
                <Button onClick={handleSave} className="gap-2">
                  <Save className="h-4 w-4" />
                  Saqlash
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Ism
                </label>
                <Input
                  value={profile.firstName}
                  onChange={(e) =>
                    setProfile({ ...profile, firstName: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Familiya
                </label>
                <Input
                  value={profile.lastName}
                  onChange={(e) =>
                    setProfile({ ...profile, lastName: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                Email
              </label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                Telefon raqam
              </label>
              <Input
                value={profile.phone}
                onChange={(e) =>
                  setProfile({ ...profile, phone: e.target.value })
                }
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) =>
                  setProfile({ ...profile, bio: e.target.value })
                }
                disabled={!isEditing}
                className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="O'zingiz haqingizda yozing..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Card */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Xavfsizlik
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-medium text-foreground">Parolni o&apos;zgartirish</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Hisobingiz xavfsizligi uchun parolni yangilang
                </p>
                <Button variant="outline" className="mt-4" size="sm">
                  Parolni o&apos;zgartirish
                </Button>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-medium text-foreground">
                  Ikki bosqichli autentifikatsiya
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Qo&apos;shimcha xavfsizlik qatlami qo&apos;shing
                </p>
                <Button variant="outline" className="mt-4" size="sm">
                  Yoqish
                </Button>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-medium text-foreground">Sessiyalar</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Faol sessiyalaringizni boshqaring
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Oxirgi kirish: Bugun, 14:30
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
