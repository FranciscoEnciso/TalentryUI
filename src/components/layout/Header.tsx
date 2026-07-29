type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-4">
      <div>
        <h2 className="text-2xl font-semibold text-slate-800">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-lg border px-3 py-2 hover:bg-gray-100">
          🔔
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            A
          </div>

          <div>
            <p className="font-medium">Administrador</p>
            <p className="text-sm text-gray-500">Talentry</p>
          </div>
        </div>
      </div>
    </header>
  );
}
