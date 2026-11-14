// Selo de status: cor + texto (a cor sozinha nunca carrega o significado)
const TONS = {
  neutro: "bg-slate-100 text-slate-700", info: "bg-sky-100 text-sky-800", ok: "bg-green-100 text-green-800",
  atencao: "bg-amber-100 text-amber-800", critico: "bg-red-100 text-red-700", roxo: "bg-violet-100 text-violet-800",
} as const;
export type TomSelo = keyof typeof TONS;

export function Selo({ tom = "neutro", children }: { tom?: TomSelo; children: React.ReactNode }) {
  return <span className={`inline-block whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium ${TONS[tom]}`}>{children}</span>;
}

export const TOM_STATUS_CHAMADO: Record<string, TomSelo> = { aberto: "info", em_andamento: "roxo", aguardando_cliente: "atencao", resolvido: "ok" };
export const TOM_PRIORIDADE: Record<string, TomSelo> = { baixa: "neutro", normal: "neutro", alta: "atencao", urgente: "critico" };
export const TOM_STATUS_CLIENTE: Record<string, TomSelo> = { prospect: "neutro", onboarding: "info", ativo: "ok", inativo: "neutro" };
