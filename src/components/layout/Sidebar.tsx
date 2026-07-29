
import Logo from "./Logo";
import SidebarItem from "./SidebarItem";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
  },
  {
    label: "Mi Día",
    href: "/mi-dia",
    icon: "miDia",
  },
  {
    label: "Vacantes",
    href: "/vacantes",
    icon: "vacantes",
  },
  {
    label: "Candidatos",
    href: "/candidatos",
    icon: "candidatos",
  },
  {
    label: "Agenda",
    href: "/agenda",
    icon: "agenda",
  },
  {
    label: "Automatizaciones",
    href: "/automatizaciones",
    icon: "automatizaciones",
  },
  {
    label: "Reportes",
    href: "/reportes",
    icon: "reportes",
  },
  {
    label: "Configuración",
    href: "/configuracion",
    icon: "configuracion",
  },
];


export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white">
      <Logo />

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.href}
              label={item.label}
              href={item.href}
              icon={item.icon}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
}
