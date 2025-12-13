"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Gamepad2, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Team {
  id: string;
  name: string;
}

export default function CreateGamePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [gameData, setGameData] = useState({
    name: "",
    rules: "",
    hasTimer: false,
    teamIds: [] as string[],
  });

  const [teams, setTeams] = useState<Team[]>([
    { id: "team1", name: "Team Alpha" },
    { id: "team2", name: "Team Beta" },
    { id: "team3", name: "Team Gamma" },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        router.push("/auth/signin");
        return;
      }

      const response = await fetch("/api/games", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(gameData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create game");
      }

      const game = await response.json();
      router.push(`/games/${game.id}`);
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleTeamToggle = (teamId: string, checked: boolean) => {
    setGameData((prev) => ({
      ...prev,
      teamIds: checked
        ? [...prev.teamIds, teamId]
        : prev.teamIds.filter((id) => id !== teamId),
    }));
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

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Gamepad2 className="mr-2 h-6 w-6" />
            Create New Game
          </CardTitle>
          <CardDescription>
            Set up a new game session for your teams
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="name">Game Name</Label>
              <Input
                id="name"
                placeholder="Enter game name"
                value={gameData.name}
                onChange={(e) =>
                  setGameData((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rules">Game Rules (Optional)</Label>
              <Textarea
                id="rules"
                placeholder="Enter any special rules for this game"
                value={gameData.rules}
                onChange={(e) =>
                  setGameData((prev) => ({ ...prev, rules: e.target.value }))
                }
                rows={3}
              />
            </div>

            <div className="space-y-3">
              <Label>Teams</Label>
              <div className="space-y-2">
                {teams.map((team) => (
                  <div key={team.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={team.id}
                      checked={gameData.teamIds.includes(team.id)}
                      onCheckedChange={(checked) =>
                        handleTeamToggle(team.id, checked as boolean)
                      }
                    />
                    <Label htmlFor={team.id} className="text-sm font-normal">
                      {team.name}
                    </Label>
                  </div>
                ))}
              </div>
              {gameData.teamIds.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Select at least one team
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasTimer"
                checked={gameData.hasTimer}
                onCheckedChange={(checked) =>
                  setGameData((prev) => ({
                    ...prev,
                    hasTimer: checked as boolean,
                  }))
                }
              />
              <Label htmlFor="hasTimer">Enable Timer</Label>
            </div>

            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/games")}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || gameData.teamIds.length === 0}
              >
                {loading ? "Creating..." : "Create Game"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
