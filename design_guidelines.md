# Design Guidelines: Retro Windows 98 Forum Website

## Design Approach
**Reference-Based:** Drawing from Windows 98 UI patterns, webcore aesthetics, and Miiverse community presentation. This is an experience-focused, visually-driven interface where the nostalgic aesthetic is the primary differentiator.

## Core Design Principles
1. **Windows 98 Authenticity:** Embrace bevel borders, inset panels, system fonts, and classic window chrome
2. **Webcore Playfulness:** Bright, saturated colors, pixel art elements, and playful typography
3. **Miiverse Community Spirit:** Grid-based community cards with custom imagery and colorful variety

## Typography
- **Primary Font:** "MS Sans Serif" with fallback to system-ui, or use a pixel font like "Press Start 2P" via Google Fonts for headings
- **Body Font:** Courier New or similar monospace for that retro forum feel
- **Sizes:** 
  - Headings: 20px-28px (pixelated/bold)
  - Body: 14px-16px
  - Small text: 12px
  - Forum posts: 14px monospace

## Layout System
**Spacing Units:** Tailwind units of 1, 2, 3, 4, 6, 8 for tight, retro-computer spacing (p-2, m-4, gap-3, etc.)

**Container Strategy:**
- Desktop windows: Fixed-width containers (800-1000px) with Windows 98-style window chrome
- Community grid: 3-4 columns on desktop, 2 on tablet, 1 on mobile
- Forum threads: Single column with nested indentation for replies

## Component Library

### Navigation
- **Taskbar-style header:** Bottom or top bar with "Start" menu aesthetic
- Window-style navigation tabs with classic raised 3D border effect
- Pixelated icons for menu items

### Windows 98 Window Chrome
- Title bar with gradient (usually blue/purple) containing window title and close/minimize buttons
- Thick gray borders with highlight/shadow creating 3D bevel effect
- Inner white/light gray content area with inset border

### Community Cards (Miiverse-style)
- Square or 4:3 ratio cards with custom banner images
- Card frame: Windows 98 raised border effect
- Title overlay on image with semi-transparent background
- Member count and post count as small badges
- Hover: Slight shadow increase (no color change)

### Forum Post Components
- Each post: Windows 98 panel with inset border
- User avatar: Small square (48x48px) with pixel art style
- Username in bold with timestamp in gray
- Post content in monospace font
- Reply thread indentation: 24px per level with connecting lines

### Forms & Inputs
- Text inputs: Inset white rectangles with dark gray border
- Buttons: Classic raised 3D effect (light top/left border, dark bottom/right)
- Checkboxes: Windows 98-style squared checkboxes
- Submit buttons: Slightly larger with more prominent bevel

### Profile Section
- Profile window: Centered modal-style with Windows chrome
- Avatar: Large square with pixelated border
- Bio: Text area with inset panel style
- Stats: Grid of small inset panels showing post count, communities joined

### Overlays/Modals
- All modals presented as floating Windows 98 windows
- Draggable title bars (visual treatment only)
- Classic "OK" and "Cancel" button styling

## Page-Specific Layouts

### Homepage/Community Browser
- Hero: Full-width banner in Windows 98 window frame with pixelated graphics and main CTA
- Community grid below: Masonry or equal-height cards showing all available communities
- Sidebar: "My Communities" quick access panel

### Community View
- Community banner: Large custom image at top in window frame
- Description panel: Inset white box with community info
- Post feed: Chronological list of posts, each in their own panel
- Create post: Sticky button or always-visible form at top

### Profile/Registration
- Center-aligned window modal (600px max width)
- Registration form fields stacked vertically
- Avatar upload: Square drop zone with pixel grid preview
- Save button: Prominent at bottom right

## Animations
Use sparingly:
- Window "opening" effect: Quick scale-in from center (0.15s)
- Button press: Invert bevel on active state (instant)
- No scroll animations or parallax effects

## Images
- **Hero Section:** Yes - pixelated/low-res aesthetic retro computer graphics or webcore imagery (pixel art landscapes, retro UI elements, rainbow gradients)
- **Community Banners:** User-uploaded custom images (encourage colorful, silly aesthetics)
- **Avatars:** User-uploaded, displayed as small squares throughout
- **Background:** Teal/tiled pattern reminiscent of Windows 98 desktop background or solid webcore colors

## Accessibility
- Maintain adequate color contrast despite bright palette
- All interactive elements have visible focus states (dotted outline, Windows style)
- Form inputs have clear labels above or to the left
- Alt text for all community banner images and avatars

## Visual Identity Notes
- **Color philosophy:** Each community can have its own accent color for its window chrome
- **Borders everywhere:** Embrace the beveled, 3D border aesthetic - never flat
- **Playful inconsistency:** Slight variations in window positions, tilted elements add to webcore charm
- **System icons:** Use pixel art versions of classic system icons (folders, documents, etc.)