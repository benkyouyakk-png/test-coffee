"use server";

import { cookies } from "next/headers";

const COOKIE_NAME = "cafe_admin_session";

// パスワードを検証してCookieをセットする
export async function loginAdmin(password: string) {
  const correctPassword = process.env.ADMIN_PASSWORD;

  if (!correctPassword) {
    return { success: false, error: "サーバー側にパスワードが設定されていません。" };
  }

  if (password === correctPassword) {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, "authenticated", {
      httpOnly: true, // JSからアクセス不可にして安全性を高める
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24時間ログイン状態を維持
      path: "/",
    });
    return { success: true };
  }

  return { success: false, error: "パスワードが正しくありません。" };
}

// ログアウト処理
export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

// ログイン済みかチェックする
export async function checkAdminAuth() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value === "authenticated";
}
