"use client";

import { useActionState } from "react";
import { Botao } from "@/components/botao";
import { esqueciSenha } from "@/lib/auth-actions";

export function EsqueciForm() {
  const [state, action, pending] = useActionState(esqueciSenha, undefined);
  return (
    <form action={action} className="space-y-3">
      <input name="email" type="email" placeholder="E-mail do seu acesso" required autoComplete="username" className="w-full rounded border px-3 py-2" />
      {state?.ok && <p className="text-sm text-emerald-700">{state.ok}</p>}
      <Botao disabled={pending} className="w-full rounded bg-brand py-2 text-white disabled:opacity-60">
        {pending ? "Enviando…" : "Enviar senha provisória"}
      </Botao>
    </form>
  );
}
