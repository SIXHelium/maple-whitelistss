import RegisterForm from "./RegisterForm";

export default function Page() {
  return (
    <main className="min-h-dvh">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="text-2xl font-bold mb-6">Whitelist Registration</h1>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 shadow-xl">
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}
