import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Users, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RetroWindow, RetroPanel } from "@/components/RetroWindow";
import { CommunityCard, CommunityCardSkeleton } from "@/components/CommunityCard";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Community } from "@shared/schema";

const colorOptions = [
  "#ff69b4", "#00ced1", "#ffff00", "#32cd32", "#ff8c00", "#9370db",
  "#ff6347", "#00bfff", "#98fb98", "#dda0dd",
];

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newCommunity, setNewCommunity] = useState({
    name: "",
    description: "",
    color: "#ff69b4",
    bannerUrl: "",
  });

  const { data: communities, isLoading } = useQuery<Community[]>({
    queryKey: ["/api/communities"],
  });

  const { data: myCommunities } = useQuery<Community[]>({
    queryKey: ["/api/communities/mine"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof newCommunity) => {
      return await apiRequest("POST", "/api/communities", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/communities"] });
      queryClient.invalidateQueries({ queryKey: ["/api/communities/mine"] });
      setDialogOpen(false);
      setNewCommunity({ name: "", description: "", color: "#ff69b4", bannerUrl: "" });
      toast({
        title: "Community Created!",
        description: "Your new community is ready for posts!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not create community. Try again!",
        variant: "destructive",
      });
    },
  });

  const handleCreate = () => {
    if (!newCommunity.name.trim()) {
      toast({
        title: "Name required",
        description: "Please enter a community name!",
        variant: "destructive",
      });
      return;
    }
    createMutation.mutate(newCommunity);
  };

  const displayName = user?.displayName || user?.username || "Friend";

  return (
    <div className="min-h-screen desktop-bg pb-16 relative scanlines">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <RetroWindow title={`Welcome back, ${displayName}!`} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="webcore-gradient-pink p-3 win98-raised">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-pixel text-sm text-primary">SillyZone</h2>
                <p className="text-sm text-muted-foreground">Your retro forum home!</p>
              </div>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="win98-raised win98-btn gap-2" data-testid="button-create-community">
                  <Plus className="w-4 h-4" />
                  Create Community
                </Button>
              </DialogTrigger>
              <DialogContent className="win98-raised border-0 max-w-md">
                <DialogHeader className="bg-primary px-3 py-2 -m-6 mb-4">
                  <DialogTitle className="text-white text-sm font-bold">Create New Community</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Community Name</Label>
                    <Input
                      id="name"
                      className="win98-inset mt-1"
                      value={newCommunity.name}
                      onChange={(e) => setNewCommunity({ ...newCommunity, name: e.target.value })}
                      placeholder="My Cool Community"
                      data-testid="input-community-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      className="win98-inset mt-1 resize-none"
                      value={newCommunity.description}
                      onChange={(e) => setNewCommunity({ ...newCommunity, description: e.target.value })}
                      placeholder="What's your community about?"
                      rows={3}
                      data-testid="input-community-description"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bannerUrl">Banner Image URL (optional)</Label>
                    <Input
                      id="bannerUrl"
                      className="win98-inset mt-1"
                      value={newCommunity.bannerUrl}
                      onChange={(e) => setNewCommunity({ ...newCommunity, bannerUrl: e.target.value })}
                      placeholder="https://example.com/image.png"
                      data-testid="input-community-banner"
                    />
                  </div>
                  <div>
                    <Label>Theme Color</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color}
                          className={`w-8 h-8 win98-raised ${
                            newCommunity.color === color ? "win98-inset" : ""
                          }`}
                          style={{ backgroundColor: color }}
                          onClick={() => setNewCommunity({ ...newCommunity, color })}
                          data-testid={`button-color-${color.replace("#", "")}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      variant="ghost"
                      className="win98-raised win98-btn"
                      onClick={() => setDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="win98-raised win98-btn bg-primary text-primary-foreground"
                      onClick={handleCreate}
                      disabled={createMutation.isPending}
                      data-testid="button-submit-community"
                    >
                      {createMutation.isPending ? "Creating..." : "Create!"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </RetroWindow>

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <RetroWindow title="All Communities" className="mb-0">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold">Browse Communities</span>
                <span className="text-xs text-muted-foreground">
                  ({communities?.length || 0} total)
                </span>
              </div>

              {isLoading ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <CommunityCardSkeleton key={i} />
                  ))}
                </div>
              ) : communities && communities.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {communities.map((community) => (
                    <CommunityCard key={community.id} community={community} />
                  ))}
                </div>
              ) : (
                <RetroPanel inset className="p-8 text-center">
                  <Users className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-muted-foreground mb-2">No communities yet!</p>
                  <p className="text-sm text-muted-foreground">
                    Be the first to create one!
                  </p>
                </RetroPanel>
              )}
            </RetroWindow>
          </div>

          <div className="space-y-4">
            <RetroWindow title="My Communities" showControls={false}>
              {myCommunities && myCommunities.length > 0 ? (
                <div className="space-y-2">
                  {myCommunities.slice(0, 5).map((community) => (
                    <a
                      key={community.id}
                      href={`/community/${community.id}`}
                      className="block"
                    >
                      <RetroPanel className="p-2 hover-elevate active-elevate-2 cursor-pointer overflow-visible">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 shrink-0"
                            style={{
                              background: community.bannerUrl
                                ? `url(${community.bannerUrl}) center/cover`
                                : community.color || "#ff69b4",
                            }}
                          />
                          <span className="text-sm truncate">{community.name}</span>
                        </div>
                      </RetroPanel>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-4">
                  You haven't joined any communities yet!
                </p>
              )}
            </RetroWindow>

            <RetroWindow title="Quick Stats" showControls={false}>
              <div className="space-y-2">
                <RetroPanel inset className="p-2 flex items-center justify-between">
                  <span className="text-xs">Communities</span>
                  <span className="font-bold text-sm">{communities?.length || 0}</span>
                </RetroPanel>
                <RetroPanel inset className="p-2 flex items-center justify-between">
                  <span className="text-xs">My Communities</span>
                  <span className="font-bold text-sm">{myCommunities?.length || 0}</span>
                </RetroPanel>
              </div>
            </RetroWindow>

            <RetroPanel className="p-3 text-center">
              <p className="text-xs text-muted-foreground font-pixel leading-relaxed">
                {">"} Have fun!<br />
                {">"} Be kind!<br />
                {">"} Stay silly!
              </p>
            </RetroPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
