import { Users, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import type { Community } from "@shared/schema";

interface CommunityCardProps {
  community: Community;
}

const defaultBanners = [
  "linear-gradient(135deg, #ff69b4 0%, #00ced1 100%)",
  "linear-gradient(135deg, #9370db 0%, #ff8c00 100%)",
  "linear-gradient(135deg, #32cd32 0%, #ffff00 100%)",
  "linear-gradient(135deg, #00ced1 0%, #ff69b4 100%)",
  "linear-gradient(135deg, #ff8c00 0%, #9370db 100%)",
];

export function CommunityCard({ community }: CommunityCardProps) {
  const bannerStyle = community.bannerUrl
    ? { backgroundImage: `url(${community.bannerUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { background: defaultBanners[Math.abs(community.name.charCodeAt(0)) % defaultBanners.length] };

  return (
    <Link href={`/community/${community.id}`}>
      <div
        className="win98-raised cursor-pointer hover-elevate active-elevate-2 overflow-visible"
        data-testid={`card-community-${community.id}`}
      >
        <div
          className="h-28 relative"
          style={bannerStyle}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-2 left-2 right-2">
            <h3 className="font-pixel text-white text-xs leading-relaxed truncate drop-shadow-lg">
              {community.name}
            </h3>
          </div>
        </div>
        <div className="p-2 bg-card">
          <p className="text-xs text-muted-foreground line-clamp-2 mb-2 h-8">
            {community.description || "A cool community for cool people!"}
          </p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {community.memberCount || 0}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              {community.postCount || 0}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function CommunityCardSkeleton() {
  return (
    <div className="win98-raised">
      <div className="h-28 bg-muted animate-pulse" />
      <div className="p-2 bg-card">
        <div className="h-3 bg-muted rounded w-3/4 mb-2 animate-pulse" />
        <div className="h-8 bg-muted rounded w-full mb-2 animate-pulse" />
        <div className="flex items-center gap-3">
          <div className="h-3 bg-muted rounded w-12 animate-pulse" />
          <div className="h-3 bg-muted rounded w-12 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
