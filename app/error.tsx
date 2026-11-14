"use client";

import Link from "next/link";

// Qualquer erro inesperado cai aqui, com caminho de volta, em vez da página genérica do Next
export default function Erro({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto mt-24 w-full max-w-md rounded-xl border bg-white p-6 text-sm shadow-sm" role="alert">
      <h1 className="mb-2 text-lg font-semibold">Algo não saiu como esperado</h1>
      <p className="mb-4 text-slate-600">Não foi possível concluir essa ação. Tente de novo; se continuar, volte ao início e avise a equipe de suporte informando o que você estava fazendo.</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="rounded bg-brand px-4 py-2 text-white">Tentar de novo</button>
        <Link href="/" className="rounded border px-4 py-2">Voltar ao início</Link>
      </div>
    </main>
  );
}
