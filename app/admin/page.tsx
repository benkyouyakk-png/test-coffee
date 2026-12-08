"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  Trash2,
  Calendar as CalendarIcon,
  List,
  Users,
  Phone,
  Mail,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminCalendar, Reservation } from "@/components/cafe/AdminCalendar";
import { AdminLoginForm } from "@/components/cafe/AdminLoginForm";
import { checkAdminAuth, logoutAdmin } from "@/app/admin/actions";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar");

  const loadReservations = async () => {
    try {
      const { data, error } = await supabase
        .from("reservations")
        .select("*")
        .order("date", { ascending: true })
        .order("time", { ascending: true })
        .abortSignal(AbortSignal.timeout(15000));

      if (error) {
        setErrorMessage("データの取得に失敗しました：" + error.message);
      } else {
        setReservations(data || []);
        setErrorMessage(null);
      }
    } catch (error) {
      setErrorMessage(
        "データの取得に失敗しました：" +
          (error instanceof Error ? error.message : "通信エラーが発生しました。")
      );
    } finally {
      setIsLoading(false);
    }
  };

  // 初回表示時に認証チェック＆データ取得
  useEffect(() => {
    const init = async () => {
      const authed = await checkAdminAuth();
      setIsAuthenticated(authed);
      if (authed) {
        await loadReservations();
      } else {
        setIsLoading(false);
      }
    };
    void init();
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoading(true);
    void loadReservations();
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setIsAuthenticated(false);
    setReservations([]);
  };

  const fetchReservations = () => {
    setIsLoading(true);
    setErrorMessage(null);
    void loadReservations();
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`${name} 様の予約を削除してもよろしいですか？`)) return;

    const { error } = await supabase.from("reservations").delete().eq("id", id);

    if (error) {
      alert("削除に失敗しました：" + error.message);
    } else {
      setReservations(reservations.filter((item) => item.id !== id));
    }
  };

  // 認証状態の確認中
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center text-sm text-stone-400">
        認証確認中...
      </div>
    );
  }

  // 未ログイン時はパスワード入力画面を表示
  if (!isAuthenticated) {
    return <AdminLoginForm onSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* 上部ナビゲーション */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-700 transition"
          >
            <ArrowLeft className="h-4 w-4" /> カフェトップへ
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {/* 表示切り替えボタン */}
            <div className="bg-stone-200/70 p-1 rounded-lg flex items-center">
              <button
                type="button"
                onClick={() => setViewMode("calendar")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  viewMode === "calendar"
                    ? "bg-white text-stone-800 shadow-sm"
                    : "text-stone-600 hover:text-stone-800"
                }`}
              >
                <CalendarIcon className="h-3.5 w-3.5" /> カレンダー
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  viewMode === "list"
                    ? "bg-white text-stone-800 shadow-sm"
                    : "text-stone-600 hover:text-stone-800"
                }`}
              >
                <List className="h-3.5 w-3.5" /> 一覧リスト
              </button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={fetchReservations}
              disabled={isLoading}
              className="gap-1.5 bg-white"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
              更新
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-1.5 text-stone-500 hover:text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" /> ログアウト
            </Button>
          </div>
        </div>

        {/* タイトル */}
        <div>
          <h1 className="text-2xl font-bold text-stone-800">予約管理ダッシュボード</h1>
          <p className="text-sm text-stone-500 mt-1">
            現在の総予約件数：{isLoading ? "確認中..." : `${reservations.length} 件`}
          </p>
        </div>

        {/* メイン表示エリア */}
        {isLoading ? (
          <Card className="p-12 text-center text-sm text-stone-400 bg-white">
            読み込み中...
          </Card>
        ) : errorMessage ? (
          <Card role="alert" className="p-12 text-center text-sm text-red-700 bg-white">
            {errorMessage}
          </Card>
        ) : viewMode === "calendar" ? (
          <AdminCalendar reservations={reservations} onDelete={handleDelete} />
        ) : (
          <Card className="border-stone-200 shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b border-stone-100 bg-stone-50/50 py-4">
              <CardTitle className="text-base font-medium flex items-center gap-2">
                予約一覧（来店日時順）
                <Badge className="bg-amber-700 hover:bg-amber-700 text-white">
                  {reservations.length} 件
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {reservations.length === 0 ? (
                <div className="p-12 text-center text-sm text-stone-400">
                  現在、予約はありません。
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-stone-50/80">
                        <TableHead className="w-[160px]">来店日時</TableHead>
                        <TableHead className="w-[90px]">人数</TableHead>
                        <TableHead className="w-[150px]">お名前</TableHead>
                        <TableHead>連絡先</TableHead>
                        <TableHead>ご要望・備考</TableHead>
                        <TableHead className="w-[80px] text-right">操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reservations.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-1.5 text-stone-800">
                              <CalendarIcon className="h-3.5 w-3.5 text-amber-700" />
                              {item.date}
                            </div>
                            <div className="text-xs text-stone-500 pl-5 mt-0.5">
                              {item.time} 〜
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="gap-1 font-normal">
                              <Users className="h-3 w-3" /> {item.guests}名
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium text-stone-800">
                            {item.name} 様
                          </TableCell>
                          <TableCell className="text-xs text-stone-600 space-y-1">
                            <div className="flex items-center gap-1.5">
                              <Phone className="h-3 w-3 text-stone-400" />
                              {item.phone}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Mail className="h-3 w-3 text-stone-400" />
                              {item.email}
                            </div>
                          </TableCell>
                          <TableCell className="text-xs text-stone-500 max-w-xs">
                            {item.notes || "-"}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(item.id, item.name)}
                              className="text-stone-400 hover:text-red-600 hover:bg-red-50"
                              title="予約を削除"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}