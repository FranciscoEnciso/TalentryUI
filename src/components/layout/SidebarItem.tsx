"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { sidebarIcons, SidebarIconName } from "./icons";

type SidebarItemProps = {
  label: string;
  href: string;
  icon: SidebarIconName;
};

export default function SidebarItem({
  label,
  href,
  icon,
}: SidebarItemProps) {
  const pathname = usePathname();

  const isActive = pathname === href;

  const Icon = sidebarIcons[icon];

  return (
    <li>
      <Link
        href={href}
        className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
          isActive
            ? "bg-slate-700 text-white"
            : "text-slate-300 hover:bg-slate-800"
        }`}
      >
        <Icon size={18} />
        <span>{label}</span>
      </Link>
    </li>
  );
}
