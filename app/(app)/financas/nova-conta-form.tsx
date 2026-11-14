"use client";

import { useActionState, useState } from "react";
import { Botao } from "@/components/botao";
import { criarLancamentoEstado, type EstadoLancamento } from "@/lib/financas-actions";

const campo = "w-full rounded border px-2 py-1 text-sm";
const Rotulo = ({ t, dica, className = "", children }: { t: string; dica?: string; className?: string; children: React.ReactNode }) => (
  <label className={`block text-sm ${className}`}><span className="font-medium">{t}</span>{children}{dica && <span className="mt-0.5 block text-xs text-slate-500">{dica}</span>}</label>
);

type Op = { id: string; nome: string };

// Formulário de nova conta a pagar/receber: rótulos sempre visíveis, parcelas só quando parcelado e erros em texto
export function NovaContaForm({ clienteId, tipo, categorias, contas, hoje }: { clienteId: string; tipo: "pagar" | "receber"; categorias: Op[]; contas: Op[]; hoje: string }) {
  const [estado, acao] = useActionState<EstadoLancamento, FormData>(criarLancamentoEstado.bind(null, clienteId, tipo), undefined);
  const [repeticao, setRepeticao] = useState(estado?.valores?.repeticao ?? "unica");
  const v = estado?.valores ?? {};
  const parceiro = tipo === "pagar" ? "Fornecedor" : "Cliente";
  return (
    <form action={acao} className="mt-3 grid gap-3 md:grid-cols-3">
      <Rotulo t="Descrição *" className="md:col-span-2"><input name="descricao" required defaultValue={v.descricao} className={campo} /></Rotulo>
      <Rotulo t="Valor (R$) *" dica="Ex.: 1.250,90"><input name="valor" required inputMode="decimal" defaultValue={v.valor} className={campo} /></Rotulo>
      <Rotulo t={parceiro}><input name="parceiro" defaultValue={v.parceiro} className={campo} /></Rotulo>
      {tipo === "receber" && <Rotulo t="WhatsApp do cliente" dica="Usado na cobrança"><input name="telefone" inputMode="tel" defaultValue={v.telefone} className={campo} /></Rotulo>}
      <Rotulo t="Vencimento *"><input name="vencimento" type="date" required defaultValue={v.vencimento ?? hoje} className={campo} /></Rotulo>
      <Rotulo t="Categoria" dica="Sem categoria a conta não entra no DRE">
        <select name="categoria" defaultValue={v.categoria ?? ""} className={campo}><option value="">Escolher…</option>{categorias.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select>
      </Rotulo>
      <Rotulo t="Conta bancária" dica={contas.length ? "Opcional" : "Nenhuma cadastrada: Cadastros → Contas bancárias"}>
        <select name="conta" defaultValue={v.conta ?? ""} className={campo}><option value="">Não informar</option>{contas.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select>
      </Rotulo>
      <Rotulo t="Repetição">
        <select name="repeticao" value={repeticao} onChange={(e) => setRepeticao(e.target.value)} className={campo}>
          <option value="unica">Lançamento único</option><option value="parcelado">Parcelado</option><option value="mensal">Recorrente (todo mês)</option>
        </select>
      </Rotulo>
      {repeticao === "parcelado" && <Rotulo t="Nº de parcelas" dica="Uma por mês, de 2 a 48"><input name="parcelas" type="number" min={2} max={48} required defaultValue={v.parcelas} className={campo} /></Rotulo>}
      {repeticao === "mensal" && <p className="self-end text-xs text-slate-500">Repete todo mês no mesmo dia, até você encerrar em Cadastros.</p>}
      <Rotulo t="Observação" className="md:col-span-3"><input name="observacao" defaultValue={v.observacao} className={campo} /></Rotulo>
      <div className="md:col-span-3 flex flex-wrap items-center gap-3">
        <Botao className="rounded bg-brand px-4 py-1.5 text-sm text-white">Salvar</Botao>
        {estado?.erro && <p role="alert" className="text-sm text-red-600">{estado.erro}</p>}
        {estado?.ok && <p role="status" className="text-sm text-green-700">✓ {estado.ok}</p>}
      </div>
    </form>
  );
}
