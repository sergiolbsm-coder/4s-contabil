import { ListaLancamentos } from "../../lancamentos-view";

export const metadata = { title: "Contas a pagar" };

export const dynamic = "force-dynamic";

export default async function Pagina({ params, searchParams }: { params: Promise<{ clienteId: string }>; searchParams: Promise<{ mes?: string; situacao?: string }> }) {
  const { clienteId } = await params;
  return <ListaLancamentos clienteId={clienteId} tipo="pagar" sp={await searchParams} />;
}
