import { LogIn, Star, Users, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RetroWindow, RetroPanel } from "@/components/RetroWindow";

export default function Landing() {
  const features = [
    {
      icon: Users,
      title: "Create Communities",
      description: "Start your own silly corner of the internet with custom banners and themes!",
      color: "#ff69b4",
    },
    {
      icon: MessageCircle,
      title: "Share & Post",
      description: "Express yourself with posts, share your thoughts, and connect with others!",
      color: "#00ced1",
    },
    {
      icon: Star,
      title: "Personalize",
      description: "Customize your profile and make it uniquely yours!",
      color: "#ffff00",
    },
  ];

  return (
    <div className="min-h-screen desktop-bg pb-16 relative scanlines">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <RetroWindow title="Welcome to SillyZone!" className="mb-6">
          <div className="text-center py-6">
            <div className="webcore-gradient p-4 inline-block mb-4">
              <h1 className="font-pixel text-lg sm:text-2xl text-white drop-shadow-lg leading-relaxed">
                SillyZone
              </h1>
            </div>
            <p className="text-xl mb-2">The Retro Forum for Silly Goobers!</p>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Create communities, share posts, and express yourself in our colorful Windows 98 inspired world!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a href="/api/login">
                <Button className="win98-raised win98-btn bg-primary text-primary-foreground font-pixel text-xs px-6 py-2 gap-2">
                  <LogIn className="w-4 h-4" />
                  Enter the Zone
                </Button>
              </a>
            </div>

            <div className="mt-6 flex justify-center gap-2 flex-wrap">
              <span className="win98-inset px-2 py-1 text-xs">FREE</span>
              <span className="win98-inset px-2 py-1 text-xs">No Downloads</span>
              <span className="win98-inset px-2 py-1 text-xs rainbow-text">100% Silly</span>
            </div>
          </div>
        </RetroWindow>

        <div className="overflow-hidden win98-raised mb-6 bg-primary">
          <div className="marquee whitespace-nowrap py-2 text-primary-foreground font-pixel text-xs">
            Welcome to SillyZone! * Join our community today! * Make friends! * Be yourself! * Have fun! * Create your own community! * Share your thoughts! *
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <RetroWindow
              key={feature.title}
              title={feature.title}
              showControls={false}
              titleBarColor={feature.color}
            >
              <div className="text-center py-4">
                <div
                  className="w-16 h-16 mx-auto mb-3 flex items-center justify-center win98-raised"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </RetroWindow>
          ))}
        </div>

        <RetroWindow title="What is SillyZone?" className="mt-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <RetroPanel inset className="p-4">
                <div className="flex items-start gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm">
                    SillyZone is a colorful, retro-themed forum inspired by Windows 98 and the early web aesthetic.
                    It's a place where you can be yourself, create communities around your interests, and connect
                    with other silly goobers who love the nostalgic vibes!
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground ml-7">
                  <li>- Create your own communities with custom colors & banners</li>
                  <li>- Post and share your thoughts freely</li>
                  <li>- Customize your profile to show off your personality</li>
                  <li>- Enjoy the cozy webcore aesthetic</li>
                </ul>
              </RetroPanel>
            </div>
            <div className="shrink-0">
              <div className="webcore-gradient-cyber p-6 win98-raised">
                <div className="font-pixel text-white text-center text-xs leading-loose">
                  <div>{">"} BE SILLY</div>
                  <div>{">"} BE KIND</div>
                  <div>{">"} HAVE FUN</div>
                </div>
              </div>
            </div>
          </div>
        </RetroWindow>

        <div className="mt-6 text-center">
          <RetroPanel className="inline-block px-4 py-2">
            <p className="text-xs text-muted-foreground">
              Best viewed with Netscape Navigator 4.0 * 800x600 resolution * <span className="blink">_</span>
            </p>
          </RetroPanel>
        </div>
      </div>
    </div>
  );
}
