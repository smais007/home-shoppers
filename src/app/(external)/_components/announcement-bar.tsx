"use client";

import { Marquee } from "@/components/ui/marquee";

export function AnnouncementBar() {
  const announcements = [
    "🚀 Big Sale This Week — Up to 50% Off!",
    "🌿 Free shipping on all organic products!",
    "💬 Chat with us live — we're here to help!",
    "🔥 Limited-time offer ends Sunday!",
  ];

  return (
    <div className="sticky top-0 z-50 w-full bg-amber-500">
      <Marquee pauseOnHover className="py-2 [--duration:25s]">
        {announcements.map((msg, i) => (
          <span key={i} className="mx-6 font-medium text-black">
            {msg}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
