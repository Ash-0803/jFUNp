"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gamepad2, Users, Trophy, Shield } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <nav className="border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Gamepad2 className="h-8 w-8 text-primary mr-2" />
              <span className="text-xl font-bold">JFUNP</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            Just For <span className="text-primary">UNlimited</span> Play
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage company fun activities, weekly games, and team competitions
            with our comprehensive gaming platform.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link href="/auth/signin">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="outline" size="lg">
                Create Account
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card>
            <CardHeader>
              <Gamepad2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Game Management</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Create, manage, and track games with ease. Support for multiple
                game types and scoring systems.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Team Organization</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Organize players into teams, assign team leads, and manage team
                dynamics effectively.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Trophy className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Leaderboards</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Track performance with comprehensive leaderboards, stats, and
                player achievements.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Secure & Fair</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Built with enterprise-grade security and fair play mechanisms
                including objections system.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">
            Ready to level up your office games?
          </h2>
          <Link href="/auth/signup">
            <Button size="lg" className="text-lg px-8 py-3">
              Start Playing Today
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
