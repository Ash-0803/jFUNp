"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, Plus, Clock, Users, Play } from "lucide-react";
import Link from "next/link";
import { Game } from "@/types";

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        window.location.href = "/auth/signin";
        return;
      }

      const response = await fetch("/api/games", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch games");
      }

      const gamesData = await response.json();
      setGames(gamesData);
    } catch (error) {
      console.error("Error fetching games:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: Game["status"]) => {
    switch (status) {
      case "created":
        return "bg-blue-100 text-blue-800";
      case "started":
        return "bg-green-100 text-green-800";
      case "ended":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: Game["status"]) => {
    switch (status) {
      case "created":
        return "Created";
      case "started":
        return "In Progress";
      case "ended":
        return "Completed";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Games</h1>
          <p className="text-muted-foreground">
            Manage and track game sessions
          </p>
        </div>
        <Link href="/games/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Game
          </Button>
        </Link>
      </div>

      {games.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Gamepad2 className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No games yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Create your first game to get started
            </p>
            <Link href="/games/create">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Game
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <Card key={game.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{game.name}</CardTitle>
                  <Badge className={getStatusColor(game.status)}>
                    {getStatusText(game.status)}
                  </Badge>
                </div>
                <CardDescription className="flex items-center">
                  <Users className="mr-1 h-4 w-4" />
                  {game.teamIds.length} team
                  {game.teamIds.length !== 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {game.rules && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {game.rules}
                    </p>
                  )}

                  {game.hasTimer && (
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="mr-1 h-4 w-4" />
                      Timer enabled
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2">
                    <Link href={`/games/${game.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>

                    {game.status === "created" && (
                      <Button size="sm">
                        <Play className="mr-1 h-4 w-4" />
                        Start
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
