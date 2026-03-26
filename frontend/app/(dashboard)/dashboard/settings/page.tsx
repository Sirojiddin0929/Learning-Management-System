"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Settings,
  Bell,
  Moon,
  Sun,
  Globe,
  Lock,
  Trash2,
  Mail,
  MessageSquare,
  Smartphone,
} from "lucide-react";

export default function SettingsPage() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [language, setLanguage] = useState("uz");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    courseUpdates: true,
    promotions: false,
    weeklyDigest: true,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Sozlamalar</h1>
        <p className="text-muted-foreground">
          Hisobingiz sozlamalarini boshqaring
        </p>
      </div>

      <div className="grid gap-6">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5" />
              Ko&apos;rinish
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Mavzu</label>
              <p className="text-sm text-muted-foreground mb-3">
                Platforma ko&apos;rinishini tanlang
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => setTheme("light")}
                  className="gap-2"
                >
                  <Sun className="h-4 w-4" />
                  Yorug&apos;
                </Button>
                <Button
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => setTheme("dark")}
                  className="gap-2"
                >
                  <Moon className="h-4 w-4" />
                  Qorong&apos;u
                </Button>
                <Button
                  variant={theme === "system" ? "default" : "outline"}
                  onClick={() => setTheme("system")}
                  className="gap-2"
                >
                  <Settings className="h-4 w-4" />
                  Tizim
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Language */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Til
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <label className="text-sm font-medium">Interfeys tili</label>
              <p className="text-sm text-muted-foreground mb-3">
                Platforma tilini tanlang
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={language === "uz" ? "default" : "outline"}
                  onClick={() => setLanguage("uz")}
                >
                  O&apos;zbek
                </Button>
                <Button
                  variant={language === "ru" ? "default" : "outline"}
                  onClick={() => setLanguage("ru")}
                >
                  Русский
                </Button>
                <Button
                  variant={language === "en" ? "default" : "outline"}
                  onClick={() => setLanguage("en")}
                >
                  English
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Bildirishnomalar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <h4 className="text-sm font-medium">Bildirishnoma usullari</h4>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">
                        Email orqali bildirishnomalar
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        email: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-gray-300"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">Push</p>
                      <p className="text-sm text-muted-foreground">
                        Brauzer bildirishnomalari
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.push}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        push: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-gray-300"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">SMS</p>
                      <p className="text-sm text-muted-foreground">
                        Telefon orqali bildirishnomalar
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.sms}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        sms: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-gray-300"
                  />
                </label>
              </div>
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <h4 className="text-sm font-medium">Bildirishnoma turlari</h4>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="font-medium text-foreground">Kurs yangilanishlari</p>
                    <p className="text-sm text-muted-foreground">
                      Yangi darslar va materiallar haqida xabar
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.courseUpdates}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        courseUpdates: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-gray-300"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="font-medium text-foreground">Haftalik hisobot</p>
                    <p className="text-sm text-muted-foreground">
                      Haftalik o&apos;qish statistikasi
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.weeklyDigest}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        weeklyDigest: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-gray-300"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="font-medium text-foreground">Aksiyalar</p>
                    <p className="text-sm text-muted-foreground">
                      Chegirmalar va maxsus takliflar
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.promotions}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        promotions: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-gray-300"
                  />
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Xavfsizlik
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Joriy parol</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Yangi parol</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Parolni tasdiqlash</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button>Parolni yangilash</Button>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200 dark:border-red-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="h-5 w-5" />
              Xavfli zona
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-foreground">Hisobni o&apos;chirish</p>
                <p className="text-sm text-muted-foreground">
                  Bu amal qaytarib bo&apos;lmaydi. Barcha ma&apos;lumotlaringiz o&apos;chiriladi.
                </p>
              </div>
              <Button variant="destructive">Hisobni o&apos;chirish</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
