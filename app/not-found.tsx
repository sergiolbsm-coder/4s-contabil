import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <main className="mx-auto mt-24 w-full max-w-md rounded-xl border bg-white p-6 text-sm shadow-sm">
      <h1 className="mb-2 text-lg font-semibold">Página não encontrada</h1>
      <p className="mb-4 text-slate-600">O endereço não existe ou você não tem acesso a ele.</p>
      <Link href="/" className="inline-block rounded bg-brand px-4 py-2 text-white">Voltar ao início</Link>
    </main>
  );
}
