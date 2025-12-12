import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { User, Mail, Calendar, Save, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RetroWindow, RetroPanel } from "@/components/RetroWindow";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Profile() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    displayName: "",
    bio: "",
    profileImageUrl: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        displayName: user.displayName || "",
        bio: user.bio || "",
        profileImageUrl: user.profileImageUrl || "",
      });
    }
  }, [user]);

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("PATCH", "/api/user/profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      setEditing(false);
      toast({
        title: "Profile Updated!",
        description: "Your changes have been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Could not update profile. Try again!",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    updateMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen desktop-bg pb-16">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <RetroWindow title="Loading Profile...">
            <div className="flex flex-col items-center py-8">
              <div className="w-24 h-24 bg-muted rounded animate-pulse mb-4" />
              <div className="h-6 bg-muted rounded w-32 mb-2 animate-pulse" />
              <div className="h-4 bg-muted rounded w-48 animate-pulse" />
            </div>
          </RetroWindow>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen desktop-bg pb-16">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <RetroWindow title="Not Logged In">
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">You need to log in to view your profile!</p>
              <a href="/api/login">
                <Button className="win98-raised win98-btn">Log In</Button>
              </a>
            </div>
          </RetroWindow>
        </div>
      </div>
    );
  }

  const initials = formData.displayName
    ? formData.displayName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
    : formData.username?.substring(0, 2).toUpperCase() || "??";

  const displayNameText = formData.displayName || formData.username || "Anonymous";

  return (
    <div className="min-h-screen desktop-bg pb-16 relative scanlines">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="win98-raised win98-btn mb-4 gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </Link>

        <RetroWindow title="My Profile" className="mb-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex flex-col items-center">
              <div className="win98-raised p-1 mb-3">
                <Avatar className="w-24 h-24">
                  <AvatarImage
                    src={formData.profileImageUrl || undefined}
                    alt={displayNameText}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-primary text-primary-foreground font-pixel text-xl">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </div>
              {editing && (
                <div className="w-full max-w-[200px]">
                  <Label htmlFor="avatar" className="text-xs">Avatar URL</Label>
                  <Input
                    id="avatar"
                    className="win98-inset mt-1 text-xs"
                    value={formData.profileImageUrl}
                    onChange={(e) => setFormData({ ...formData, profileImageUrl: e.target.value })}
                    placeholder="https://..."
                    data-testid="input-avatar-url"
                  />
                </div>
              )}
            </div>

            <div className="flex-1 space-y-4">
              {editing ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        className="win98-inset mt-1"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        placeholder="username"
                        data-testid="input-username"
                      />
                    </div>
                    <div>
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input
                        id="displayName"
                        className="win98-inset mt-1"
                        value={formData.displayName}
                        onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                        placeholder="Display Name"
                        data-testid="input-display-name"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      className="win98-inset mt-1 resize-none"
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      placeholder="Tell us about yourself..."
                      rows={3}
                      data-testid="input-bio"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h2 className="font-pixel text-sm text-primary mb-1" data-testid="text-display-name">
                      {displayNameText}
                    </h2>
                    <p className="text-xs text-muted-foreground mb-1">@{formData.username}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Mail className="w-3 h-3" />
                      <span data-testid="text-email">{user.email}</span>
                    </div>
                  </div>
                  <RetroPanel inset className="p-3">
                    <div className="flex items-start gap-2">
                      <User className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                      <p className="text-sm" data-testid="text-bio">
                        {formData.bio || "No bio yet. Click Edit to add one!"}
                      </p>
                    </div>
                  </RetroPanel>
                </>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-border">
            {editing ? (
              <>
                <Button
                  variant="ghost"
                  className="win98-raised win98-btn"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      username: user.username || "",
                      displayName: user.displayName || "",
                      bio: user.bio || "",
                      profileImageUrl: user.profileImageUrl || "",
                    });
                  }}
                >
                  Cancel
                </Button>
                <Button
                  className="win98-raised win98-btn bg-primary text-primary-foreground gap-2"
                  onClick={handleSave}
                  disabled={updateMutation.isPending}
                  data-testid="button-save-profile"
                >
                  <Save className="w-4 h-4" />
                  {updateMutation.isPending ? "Saving..." : "Save"}
                </Button>
              </>
            ) : (
              <Button
                className="win98-raised win98-btn"
                onClick={() => setEditing(true)}
                data-testid="button-edit-profile"
              >
                Edit Profile
              </Button>
            )}
          </div>
        </RetroWindow>

        <RetroWindow title="Account Info" showControls={false}>
          <div className="space-y-2">
            <RetroPanel inset className="p-2 flex items-center justify-between gap-2">
              <span className="text-xs flex items-center gap-2">
                <Mail className="w-3 h-3" />
                Email
              </span>
              <span className="text-xs text-muted-foreground truncate">{user.email}</span>
            </RetroPanel>
            <RetroPanel inset className="p-2 flex items-center justify-between gap-2">
              <span className="text-xs flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                Member since
              </span>
              <span className="text-xs text-muted-foreground">
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "Unknown"}
              </span>
            </RetroPanel>
          </div>
        </RetroWindow>

        <div className="mt-6">
          <RetroPanel className="p-3 text-center">
            <a href="/api/logout">
              <Button variant="destructive" className="win98-raised win98-btn" data-testid="button-logout">
                Log Out
              </Button>
            </a>
          </RetroPanel>
        </div>
      </div>
    </div>
  );
}
