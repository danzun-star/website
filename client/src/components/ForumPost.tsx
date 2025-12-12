import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { PostWithAuthor } from "@shared/schema";
import { RetroPanel } from "./RetroWindow";

interface ForumPostProps {
  post: PostWithAuthor;
}

export function ForumPost({ post }: ForumPostProps) {
  const initials = post.author.displayName
    ? post.author.displayName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
    : post.author.username?.substring(0, 2).toUpperCase() || "??";

  const displayName = post.author.displayName || post.author.username || "Anonymous";

  return (
    <RetroPanel inset className="p-3" data-testid={`post-${post.id}`}>
      <div className="flex gap-3">
        <Avatar className="w-12 h-12 shrink-0 border-2 border-muted">
          <AvatarImage
            src={post.author.profileImageUrl || undefined}
            alt={displayName}
            className="object-cover"
          />
          <AvatarFallback className="bg-primary text-primary-foreground font-pixel text-xs">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-bold text-sm" data-testid={`text-author-${post.id}`}>
              {displayName}
            </span>
            <span className="text-xs text-muted-foreground">
              {post.createdAt && formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </span>
          </div>
          <h4 className="font-bold text-base mb-1" data-testid={`text-title-${post.id}`}>
            {post.title}
          </h4>
          <p className="text-sm font-mono whitespace-pre-wrap" data-testid={`text-content-${post.id}`}>
            {post.content}
          </p>
        </div>
      </div>
    </RetroPanel>
  );
}

export function ForumPostSkeleton() {
  return (
    <RetroPanel inset className="p-3">
      <div className="flex gap-3">
        <div className="w-12 h-12 bg-muted rounded animate-pulse shrink-0" />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-4 bg-muted rounded w-24 animate-pulse" />
            <div className="h-3 bg-muted rounded w-16 animate-pulse" />
          </div>
          <div className="h-5 bg-muted rounded w-3/4 mb-2 animate-pulse" />
          <div className="space-y-1">
            <div className="h-4 bg-muted rounded w-full animate-pulse" />
            <div className="h-4 bg-muted rounded w-5/6 animate-pulse" />
          </div>
        </div>
      </div>
    </RetroPanel>
  );
}
