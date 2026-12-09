"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  onSuccess: () => void;
};

export function AdminLoginForm({ onSuccess }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const correctPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (password === correctPassword) {
      sessionStorage.setItem("cafe_admin_auth", "true");
      onSuccess();
    } else {
      setError("パスワードが正しくありません。");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-700 transition"
        >
          <ArrowLeft className="h-4 w-4" /> カフェトップへ戻る
        </Link>

        <Card className="border-stone-200 shadow-sm bg-white">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center">
              <Lock className="h-6 w-6" />
            </div>
            <CardTitle className="text-xl font-bold text-stone-800">
              スタッフ専用ログイン
            </CardTitle>
            <CardDescription>
              予約管理画面を表示するにはパスワードを入力してください。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-password">管理者パスワード</Label>
                <Input
                  id="admin-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-stone-200"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600 font-medium bg-red-50 p-2.5 rounded-lg">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                className="w-full bg-amber-700 hover:bg-amber-800 text-white"
              >
                ログイン
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
