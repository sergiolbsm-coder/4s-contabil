import Link from "next/link";
import { EsqueciForm } from "./esqueci-form";

export const metadata = { title: "Esqueci minha senha" };

export default function EsqueciSenha() {
  return (
    <main className="mx-auto mt-24 w-full max-w-sm rounded-2xl border bg-white p-8 shadow-[0_24px_64px_rgba(57,22,148,0.12)]" style={{ "--brand": "#391694" } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-idl-marca.png" alt="Instituto da Liderança" width={414} height={161} className="mx-auto mb-3 h-auto w-64" />
      <p className="mb-5 text-center text-sm text-slate-500">Informe o e-mail do seu acesso. Se ele existir, enviaremos uma senha provisória.</p>
      <EsqueciForm />
      <p className="mt-4 text-center text-sm"><Link href="/login" className="text-slate-500 underline">← Voltar ao login</Link></p>
    </main>
  );
}
