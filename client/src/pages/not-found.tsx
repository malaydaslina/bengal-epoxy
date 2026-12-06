import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#110d0a] px-4 text-[#efe8df]">
      <Card className="w-full max-w-md border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl text-center">
        <CardContent className="pt-8 pb-8 px-6">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-orange-500/10 text-orange-400">
              <AlertCircle className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-2xl font-bold font-serif text-white tracking-tight">404 - Page Not Found</h1>
          <p className="mt-3 text-sm text-[#c8b8a7]">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-[#f48020] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/40 hover:bg-[#ff8f33] transition-colors"
            >
              Return to Bengal Epoxy
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
