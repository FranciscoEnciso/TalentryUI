type SidebarItemProps = {
  label: string;
};

export default function SidebarItem({ label }: SidebarItemProps) {
  return (
    <li className="cursor-pointer rounded-lg px-4 py-3 transition-colors hover:bg-slate-800">
      {label}
    </li>
  );
}