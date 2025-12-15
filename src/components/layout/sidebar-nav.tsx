"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Book,
  LayoutDashboard,
  Newspaper,
  Palette,
  BotMessageSquare,
} from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter
} from "@/components/ui/sidebar";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/posts", label: "Posts", icon: Newspaper },
  { href: "/media", label: "Media", icon: Book },
  { href: "/autoblog", label: "AutoBlogger", icon: BotMessageSquare },
  { href: "/themes", label: "Theme Builder", icon: Palette },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2">
           <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-primary"
            >
              <path d="M12 6V3" />
              <path d="M12 21v-3" />
              <path d="M6 12H3" />
              <path d="M21 12h-3" />
              <path d="m18.36 18.36-.78-.78" />
              <path d="m6.42 6.42-.78-.78" />
              <path d="m18.36 5.64-.78.78" />
              <path d="m6.42 17.58-.78.78" />
              <circle cx="12" cy="12" r="2" />
            </svg>
          <h1 className="font-headline text-lg font-bold text-foreground truncate">
            Steampunk AutoBlogger
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href))}
                tooltip={link.label}
              >
                <Link href={link.href}>
                  <link.icon className="h-5 w-5" />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Footer content can go here */}
      </SidebarFooter>
    </>
  );
}
