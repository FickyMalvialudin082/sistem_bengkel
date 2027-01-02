import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession, logoutAction } from "@/actions/auth";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Dashboard Bengkel
            </h1>
            <p className="text-sm text-gray-500">
              Selamat datang, {session.name} ({session.role})
            </p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition"
            >
              Logout
            </button>
          </form>
        </div>

        <p className="text-gray-600 text-sm">
          Halaman dashboard masih dalam pengembangan.{" "}
          <Link href="/" className="text-blue-600 hover:underline">
            Kembali ke beranda
          </Link>
        </p>
      </div>
    </div>
  );
}
