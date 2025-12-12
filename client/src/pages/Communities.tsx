import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Search, Users, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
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
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Community } from "@shared/schema";

const colorOptions = [
  "#ff69b4", "#00ced1", "#ffff00", "#32cd32", "#ff8c00", "#9370db",
  "#ff6347", "#00bfff", "#98fb98", "#dda0dd",
];

export default function Communities() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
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
        description: "Your new community is ready!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not create community.",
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

  const filteredCommunities = communities?.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen desktop-bg pb-16 relative scanlines">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="win98-raised win98-btn mb-4 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </Link>

        <RetroWindow title="Browse Communities" className="mb-6">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                className="win98-inset pl-8"
                placeholder="Search communities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-communities"
              />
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

          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm">
              {filteredCommunities?.length || 0} communities
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
          </div>

          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <CommunityCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredCommunities && filteredCommunities.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCommunities.map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </div>
          ) : (
            <RetroPanel inset className="p-8 text-center">
              <Users className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-muted-foreground mb-2">
                {searchQuery ? "No communities found!" : "No communities yet!"}
              </p>
              <p className="text-sm text-muted-foreground">
                {searchQuery
                  ? "Try a different search term."
                  : "Be the first to create one!"}
              </p>
            </RetroPanel>
          )}
        </RetroWindow>
      </div>
    </div>
  );
}
