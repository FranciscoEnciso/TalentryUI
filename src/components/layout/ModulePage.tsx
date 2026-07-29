import AppLayout from "./AppLayout";

type ModulePageProps = {
  title: string;
};

export default function ModulePage({ title }: ModulePageProps) {
  return (
    <AppLayout title={title}>
      <h1 className="text-3xl font-bold">{title}</h1>

      <p className="mt-4 text-gray-600">
        Bienvenido a Talentry.
      </p>
    </AppLayout>
  );
}

