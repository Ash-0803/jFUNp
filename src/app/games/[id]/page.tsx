"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Play,
  Square,
  Trophy,
  Clock,
  Users,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { Game, Score } from "@/types";

export default function GameDetailPage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.id as string;

  const [game, setGame] = useState<Game | null>(null);
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (gameId) {
      fetchGame();
      fetchScores();
    }
  }, [gameId]);

  const fetchGame = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        router.push("/auth/signin");
        return;
      }

      const response = await fetch(`/api/games/${gameId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch game");
      }

      const gameData = await response.json();
      setGame(gameData);
    } catch (error) {
      console.error("Error fetching game:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchScores = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) return;

      const response = await fetch(`/api/games/${gameId}/scores`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const scoresData = await response.json();
        setScores(scoresData);
      }
    } catch (error) {
      console.error("Error fetching scores:", error);
    }
  };

  const handleStartGame = async () => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`/api/games/${gameId}/start`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        await fetchGame();
      }
    } catch (error) {
      console.error("Error starting game:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleEndGame = async () => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`/api/games/${gameId}/end`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        await fetchGame();
      }
    } catch (error) {
      console.error("Error ending game:", error);
    } finally {
      setActionLoading(false);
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

  if (!game) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Game not found</h2>
          <Link href="/games">
            <Button>Back to Games</Button>
          </Link>
        </div>
      </div>
    );
  }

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

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <Link
          href="/games"
          className="inline-flex items-center text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Games
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{game.name}</CardTitle>
                  <CardDescription className="flex items-center mt-2">
                    <Badge className={getStatusColor(game.status)}>
                      {getStatusText(game.status)}
                    </Badge>
                  </CardDescription>
                </div>
                <div className="flex space-x-2">
                  {game.status === "created" && (
                    <Button onClick={handleStartGame} disabled={actionLoading}>
                      <Play className="mr-2 h-4 w-4" />
                      {actionLoading ? "Starting..." : "Start Game"}
                    </Button>
                  )}
                  {game.status === "started" && (
                    <Button onClick={handleEndGame} disabled={actionLoading}>
                      <Square className="mr-2 h-4 w-4" />
                      {actionLoading ? "Ending..." : "End Game"}
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {game.rules && (
                <div>
                  <h3 className="font-semibold mb-2">Game Rules</h3>
                  <p className="text-muted-foreground">{game.rules}</p>
                </div>
              )}

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Users className="mr-1 h-4 w-4" />
                  {game.teamIds.length} team
                  {game.teamIds.length !== 1 ? "s" : ""}
                </div>
                {game.hasTimer && (
                  <div className="flex items-center">
                    <Clock className="mr-1 h-4 w-4" />
                    Timer enabled
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Scores</CardTitle>
              <CardDescription>
                Track team scores and performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {scores.length === 0 ? (
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No scores yet</p>
                  {game.status === "started" && (
                    <Button className="mt-4">Add Score</Button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {scores.map((score) => (
                    <div
                      key={score.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">Team {score.teamId}</p>
                        {score.timerSeconds && (
                          <p className="text-sm text-muted-foreground">
                            Time: {Math.floor(score.timerSeconds / 60)}:
                            {(score.timerSeconds % 60)
                              .toString()
                              .padStart(2, "0")}
                          </p>
                        )}
                      </div>
                      <div className="text-2xl font-bold">{score.points}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Game Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full">
                <Settings className="mr-2 h-4 w-4" />
                Edit Game
              </Button>
              <Button variant="outline" className="w-full">
                <Trophy className="mr-2 h-4 w-4" />
                Select Player of Match
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
