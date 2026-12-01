import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <main className="login-page">
      <div className="login-card">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>
          Let’s get you
          <br />
          back on track.
        </h1>
        <p>This page isn’t part of the workspace.</p>
        <Button asChild>
          <Link href="/dashboard">Back to overview</Link>
        </Button>
      </div>
    </main>
  );
}
