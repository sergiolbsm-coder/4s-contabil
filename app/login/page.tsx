import { headers } from "next/headers";
import { and, eq, or } from "drizzle-orm";
import { db } from "@/lib/db";
import { escritorios } from "@/db/schema";
import { PRODUTO, corSegura } from "@/lib/escritorio";
import { LoginForm } from "./login-form";

export const metadata = { title: "Entrar" };
export const dynamic = "force-dynamic";

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  const host = ((await headers()).get("host") ?? "").split(":")[0].toLowerCase();
  const slug = (e ?? "").toLowerCase();
  const [esc] = await db
    .select({ nome: escritorios.nome, cor: escritorios.corPrimaria, logoUrl: escritorios.logoUrl })
    .from(escritorios)
    .where(and(eq(escritorios.ativo, true), or(host ? eq(escritorios.dominio, host) : undefined, slug ? eq(escritorios.slug, slug) : undefined)))
    .limit(1);

  // Escritório com domínio próprio: layout simples (sem coluna de marketing IDL)
  if (esc) {
    return (
      <main className="mx-auto mt-24 w-full max-w-sm rounded-2xl border bg-white p-8 shadow-[0_24px_64px_rgba(57,22,148,0.12)]"
        style={{ "--brand": corSegura(esc.cor) } as React.CSSProperties}>
        {esc.logoUrl
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={esc.logoUrl} alt={esc.nome} className="mb-2 max-h-12" />
          : <h1 className="mb-1">{esc.nome}</h1>}
        <p className="mb-5 text-center text-sm text-slate-500">Acesse o sistema de operação</p>
        <LoginForm />
        <p className="mt-4 text-center text-[10px] uppercase tracking-wide text-slate-400">{PRODUTO}</p>
      </main>
    );
  }

  // Sem escritório detectado: layout dois-colunas com marketing IDL
  return (
    <>
    <style>{`
      @media (max-width: 768px) { .idl-left-col { display: none !important; } .idl-right-col { width: 100% !important; height: 100vh; } }
      .idl-input:focus { outline: 2px solid #A78BFA !important; outline-offset: 1px; }
      .idl-btn:hover { opacity: .9; transform: translateY(-1px); transition: all .15s; }
      a { transition: color .15s; }
    `}</style>
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "'Inter', sans-serif" }}>

      {/* Coluna esquerda — marketing */}
      <div className="idl-left-col" style={{
        flex: 1, background: "linear-gradient(160deg,#1A0A3B 0%,#2D0A5F 40%,#0F172A 100%)",
        color: "#fff", padding: "40px 56px", display: "flex", flexDirection: "column",
        justifyContent: "flex-start", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 60% 40% at 70% 10%,rgba(94,56,255,.28) 0%,transparent 60%), radial-gradient(ellipse 50% 50% at 20% 85%,rgba(192,38,211,.22) 0%,transparent 60%)" }} />

        <div style={{ position: "relative", maxWidth: "520px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, marginBottom: 18,
            background: "rgba(94,56,255,.3)", border: "1px solid rgba(94,56,255,.5)",
            borderRadius: 100, padding: "4px 14px", fontSize: 11, fontWeight: 600, color: "#A78BFA" }}>
            🧾 Plataforma de operação contábil para escritórios IDL
          </div>

          <h1 style={{ fontSize: "clamp(26px,3.2vw,38px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-.02em", marginBottom: 14 }}>
            Guia completo da sua<br />gestão de contas<br />
            <span style={{ fontSize: "0.66em", background: "linear-gradient(90deg,#A78BFA,#F0ABFC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              (financeiro, marketing e growth)
            </span>
          </h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,.65)", lineHeight: 1.65, marginBottom: 44 }}>
            Clientes, onboarding, chamados, obrigações e faturamento em um único lugar — com identidade visual personalizada para o seu escritório.
          </p>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 44 }}>
            {[
              { v: "∞", l: "Clientes" },
              { v: "360°", l: "Visão do escritório" },
              { v: "1", l: "Plataforma unificada" },
              { v: "24/7", l: "Acesso online" },
            ].map(s => (
              <div key={s.l} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, padding: "14px 10px", textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#A78BFA,#F0ABFC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.v}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,.45)", marginTop: 2, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".07em" }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div style={{ marginBottom: 44 }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em", color: "rgba(255,255,255,.35)", marginBottom: 16 }}>O que você, dono do negócio, encontra aqui</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { icon: "💰", t: "Financeiro em um só lugar", d: "Contas a pagar, a receber e fluxo de caixa" },
                { icon: "📊", t: "Resultado da empresa", d: "DRE e indicadores para decidir" },
                { icon: "🚀", t: "Marketing e growth", d: "Campanhas, vendas, CAC e metas" },
                { icon: "🤝", t: "Integrado ao seu contador", d: "Feche o mês e envie direto à contabilidade" },
                { icon: "📁", t: "Seus documentos", d: "O que o contador publica, sempre à mão" },
                { icon: "💬", t: "Fale com a contabilidade", d: "Abra chamados e acompanhe as respostas" },
              ].map(f => (
                <div key={f.t} style={{ display: "flex", gap: 11, alignItems: "flex-start",
                  background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)",
                  borderRadius: 12, padding: 13 }}>
                  <div style={{ flexShrink: 0, width: 34, height: 34, borderRadius: 9, fontSize: 18,
                    background: "linear-gradient(135deg,rgba(94,56,255,.4),rgba(192,38,211,.4))",
                    display: "flex", alignItems: "center", justifyContent: "center" }}>{f.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 2 }}>{f.t}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)", lineHeight: 1.4 }}>{f.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {[
              "Veja quanto entra, quanto sai e o que vence, sem planilhas soltas",
              "Avisos de contas vencidas, inadimplência e saldo projetado",
              "Saiba quanto falta para bater a meta de vendas",
              "Funcionários e fechamento do mês no mesmo sistema",
              "Integre tudo, inclusive com o seu contador",
            ].map(b => (
              <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: "rgba(255,255,255,.72)" }}>
                <span style={{ color: "#00D0C9", flexShrink: 0 }}>✓</span> {b}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coluna direita — formulário */}
      <div className="idl-right-col" style={{
        width: 420, flexShrink: 0, background: "#F8F7FF",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "48px 40px", position: "sticky", top: 0, height: "100vh", overflowY: "auto",
      }}>
        <div style={{ width: "100%", maxWidth: 340 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-idl-marca.png" alt="Instituto da Liderança" width={414} height={161} style={{ width: "100%", maxWidth: 320, height: "auto", display: "inline-block" }} />
          </div>
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E0FF", boxShadow: "0 4px 24px rgba(94,56,255,.08)", padding: 28 }}>
            <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 4, color: "#2D1B8A" }}>Entrar na plataforma</h2>
            <p style={{ fontSize: 13, color: "#8B7FC4", marginBottom: 22 }}>Acesse com seu e-mail e senha</p>
            <LoginForm />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 20 }}>
            {[
              { icon: "🏢", t: "Acesse com ?e=slug do escritório para personalizar" },
              { icon: "🔒", t: "Dados protegidos e isolados por escritório" },
              { icon: "✅", t: "Plataforma certificada pelo Instituto da Liderança" },
            ].map(s => (
              <div key={s.t} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 11, color: "#8B7FC4" }}>
                <span style={{ flexShrink: 0 }}>{s.icon}</span> {s.t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
