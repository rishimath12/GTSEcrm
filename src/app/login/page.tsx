import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoHomeLink } from "@/components/layout/logo-home-link";
export const metadata = { title: "Welcome" };
export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-card">
        <LogoHomeLink className="login-brand" />
        <p className="eyebrow">GTSE CRM</p>
        <h1>
          Your team.
          <br />
          One workspace.
        </h1>
        <p>
          A connected starting point for Sales, Reservations, and Management.
        </p>
        <Button asChild>
          <Link href="/dashboard">
            Explore the team demo <ArrowRight size={17} />
          </Link>
        </Button>
        <p className="page-note">
          Sample-data preview. Supabase sign-in will be implemented in the next
          development phase.
        </p>
      </div>
    </main>
  );
}
