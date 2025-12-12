import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Home, Users, User, LogIn, LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";

interface TaskbarProps {
  theme: "light" | "dark";
  onThemeToggle: () => void;
}

export function Taskbar({ theme, onThemeToggle }: TaskbarProps) {
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, isLoading } = useAuth();

  const initials = user?.displayName
    ? user.displayName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
    : user?.username?.substring(0, 2).toUpperCase() || "??";

  const displayName = user?.displayName || user?.username || "User";

  const menuItems = [
    { icon: Home, label: "Home", href: "/", show: isAuthenticated },
    { icon: Users, label: "Communities", href: "/communities", show: isAuthenticated },
    { icon: User, label: "My Profile", href: "/profile", show: isAuthenticated },
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 win98-raised">
        <div className="flex items-center justify-between gap-2 px-1 py-1 bg-card">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="win98-raised win98-btn font-pixel text-xs px-3 gap-1"
              onClick={() => setStartMenuOpen(!startMenuOpen)}
              data-testid="button-start-menu"
            >
              <span className="text-lg">*</span>
              <span className="hidden sm:inline">Start</span>
            </Button>

            <div className="h-6 w-px bg-border mx-1" />

            {isAuthenticated && menuItems.filter(i => i.show).map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`win98-raised win98-btn px-2 gap-1 ${
                    location === item.href ? "win98-inset" : ""
                  }`}
                  data-testid={`button-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="hidden md:inline text-xs">{item.label}</span>
                </Button>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="win98-raised win98-btn"
              onClick={onThemeToggle}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            {!isLoading && isAuthenticated && user && (
              <Link href="/profile">
                <div className="win98-inset p-1 flex items-center gap-2 cursor-pointer">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={user.profileImageUrl || undefined} alt={displayName} className="object-cover" />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs hidden lg:inline max-w-20 truncate">{displayName}</span>
                </div>
              </Link>
            )}

            <div className="win98-inset px-2 py-0.5 text-xs text-muted-foreground hidden sm:block">
              {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </div>
          </div>
        </div>
      </nav>

      {startMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setStartMenuOpen(false)}
          />
          <div className="fixed bottom-12 left-1 z-50 win98-raised w-56" data-testid="menu-start">
            <div className="bg-primary py-2 px-1 text-primary-foreground font-pixel text-xs writing-mode-vertical rotate-180"
                 style={{ writingMode: "vertical-rl" }}>
              SillyZone
            </div>
            <div className="bg-card py-1">
              {isAuthenticated ? (
                <>
                  {menuItems.filter(i => i.show).map((item) => (
                    <Link key={item.href} href={item.href}>
                      <button
                        onClick={() => setStartMenuOpen(false)}
                        className="w-full px-3 py-2 flex items-center gap-3 text-sm hover-elevate"
                        data-testid={`menu-item-${item.label.toLowerCase().replace(" ", "-")}`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </button>
                    </Link>
                  ))}
                  <div className="border-t border-border my-1" />
                  <a href="/api/logout">
                    <button
                      className="w-full px-3 py-2 flex items-center gap-3 text-sm hover-elevate text-destructive"
                      data-testid="button-logout"
                    >
                      <LogOut className="w-5 h-5" />
                      Log Out
                    </button>
                  </a>
                </>
              ) : (
                <a href="/api/login">
                  <button
                    className="w-full px-3 py-2 flex items-center gap-3 text-sm hover-elevate"
                    data-testid="button-login"
                  >
                    <LogIn className="w-5 h-5" />
                    Log In
                  </button>
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
