import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ArrowLeft, Users, MessageSquare, Plus, Send } from "lucide-react";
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
import { ForumPost, ForumPostSkeleton } from "@/components/ForumPost";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Community, PostWithAuthor } from "@shared/schema";

export default function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", content: "" });

  const { data: community, isLoading: communityLoading } = useQuery<Community>({
    queryKey: ["/api/communities", id],
  });

  const { data: posts, isLoading: postsLoading } = useQuery<PostWithAuthor[]>({
    queryKey: ["/api/communities", id, "posts"],
  });

  const { data: isMember } = useQuery<{ isMember: boolean }>({
    queryKey: ["/api/communities", id, "membership"],
    enabled: !!user,
  });

  const joinMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/communities/${id}/join`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/communities", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/communities", id, "membership"] });
      queryClient.invalidateQueries({ queryKey: ["/api/communities/mine"] });
      toast({
        title: "Joined!",
        description: "You're now a member of this community!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not join community.",
        variant: "destructive",
      });
    },
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: typeof newPost) => {
      return await apiRequest("POST", `/api/communities/${id}/posts`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/communities", id, "posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/communities", id] });
      setDialogOpen(false);
      setNewPost({ title: "", content: "" });
      toast({
        title: "Posted!",
        description: "Your post is now live!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not create post. Try again!",
        variant: "destructive",
      });
    },
  });

  const handleCreatePost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill in both title and content!",
        variant: "destructive",
      });
      return;
    }
    createPostMutation.mutate(newPost);
  };

  if (communityLoading) {
    return (
      <div className="min-h-screen desktop-bg pb-16">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <RetroWindow title="Loading...">
            <div className="h-32 bg-muted animate-pulse mb-4" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <ForumPostSkeleton key={i} />
              ))}
            </div>
          </RetroWindow>
        </div>
      </div>
    );
  }

  if (!community) {
    return (
      <div className="min-h-screen desktop-bg pb-16">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <RetroWindow title="Not Found">
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">This community doesn't exist!</p>
              <Link href="/">
                <Button className="win98-raised win98-btn gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back Home
                </Button>
              </Link>
            </div>
          </RetroWindow>
        </div>
      </div>
    );
  }

  const bannerStyle = community.bannerUrl
    ? { backgroundImage: `url(${community.bannerUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { background: community.color || "#ff69b4" };

  return (
    <div className="min-h-screen desktop-bg pb-16 relative scanlines">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="win98-raised win98-btn mb-4 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </Link>

        <RetroWindow
          title={community.name}
          titleBarColor={community.color || undefined}
          className="mb-6"
        >
          <div className="h-32 -m-3 mb-3 relative" style={bannerStyle}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <h1 className="font-pixel text-white text-sm sm:text-base drop-shadow-lg mb-1">
                {community.name}
              </h1>
              <div className="flex items-center gap-3 text-white/80 text-xs">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {community.memberCount || 0} members
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3 h-3" />
                  {community.postCount || 0} posts
                </span>
              </div>
            </div>
          </div>

          <RetroPanel inset className="p-3 mb-4">
            <p className="text-sm">
              {community.description || "A cool community for cool people!"}
            </p>
          </RetroPanel>

          <div className="flex flex-wrap gap-2 items-center justify-between">
            {!isMember?.isMember && user && (
              <Button
                className="win98-raised win98-btn bg-primary text-primary-foreground gap-2"
                onClick={() => joinMutation.mutate()}
                disabled={joinMutation.isPending}
                data-testid="button-join-community"
              >
                <Users className="w-4 h-4" />
                {joinMutation.isPending ? "Joining..." : "Join Community"}
              </Button>
            )}

            {isMember?.isMember && (
              <span className="win98-inset px-2 py-1 text-xs text-muted-foreground">
                Member
              </span>
            )}

            {isMember?.isMember && (
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="win98-raised win98-btn gap-2"
                    data-testid="button-create-post"
                  >
                    <Plus className="w-4 h-4" />
                    New Post
                  </Button>
                </DialogTrigger>
                <DialogContent className="win98-raised border-0 max-w-md">
                  <DialogHeader
                    className="px-3 py-2 -m-6 mb-4"
                    style={{ background: community.color || "#ff69b4" }}
                  >
                    <DialogTitle className="text-white text-sm font-bold">
                      Create Post in {community.name}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        className="win98-inset mt-1"
                        value={newPost.title}
                        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                        placeholder="What's on your mind?"
                        data-testid="input-post-title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="content">Content</Label>
                      <Textarea
                        id="content"
                        className="win98-inset mt-1 resize-none font-mono"
                        value={newPost.content}
                        onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                        placeholder="Share your thoughts..."
                        rows={5}
                        data-testid="input-post-content"
                      />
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
                        className="win98-raised win98-btn gap-2"
                        style={{ backgroundColor: community.color || "#ff69b4", color: "white" }}
                        onClick={handleCreatePost}
                        disabled={createPostMutation.isPending}
                        data-testid="button-submit-post"
                      >
                        <Send className="w-4 h-4" />
                        {createPostMutation.isPending ? "Posting..." : "Post!"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </RetroWindow>

        <RetroWindow title="Posts" showControls={false}>
          {postsLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <ForumPostSkeleton key={i} />
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="space-y-4">
              {posts.map((post) => (
                <ForumPost key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <RetroPanel inset className="p-8 text-center">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-muted-foreground mb-2">No posts yet!</p>
              <p className="text-sm text-muted-foreground">
                {isMember?.isMember
                  ? "Be the first to post something!"
                  : "Join the community to start posting!"}
              </p>
            </RetroPanel>
          )}
        </RetroWindow>
      </div>
    </div>
  );
}
