import {
  LayoutDashboard,
  CalendarDays,
  BriefcaseBusiness,
  Users,
  Calendar,
  Bot,
  ChartColumn,
  Settings,
} from "lucide-react";

export const sidebarIcons = {
  dashboard: LayoutDashboard,
  miDia: CalendarDays,
  vacantes: BriefcaseBusiness,
  candidatos: Users,
  agenda: Calendar,
  automatizaciones: Bot,
  reportes: ChartColumn,
  configuracion: Settings,
};

export type SidebarIconName = keyof typeof sidebarIcons;
