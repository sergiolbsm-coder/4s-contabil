"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { auditoria, escritorios, sessoes, usuarios } from "@/db/schema";
import { criarSessao, encerrarSessao, exigirUsuario } from "@/lib/session";
import { gerarSenhaTemporaria } from "@/lib/senha";
import { enviarAcesso } from "@/lib/mail";
import { homePara } from "@/lib/papeis";

const schema = z.object({ email: z.email(), senha: z.string().min(1) });

export async function entrar(_prev: { erro?: string } | undefined, form: FormData) {
  const parsed = schema.safeParse({
    email: String(form.get("email") ?? "").trim().toLowerCase(),
    senha: form.get("senha"),
  });
  if (!parsed.success) return { erro: "Informe e-mail e senha." };

  const [row] = await db
    .select({ u: usuarios, ativoEscritorio: escritorios.ativo })
    .from(usuarios)
    .innerJoin(escritorios, eq(escritorios.id, usuarios.escritorioId))
    .where(eq(usuarios.email, parsed.data.email))
    .limit(1);
  const u = row?.u;
  // compara sempre, para não revelar se o e-mail existe
  const ok = await bcrypt.compare(parsed.data.senha, u?.senhaHash ?? "$2b$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidi");
  if (!u || !u.ativo || !ok) return { erro: "E-mail ou senha inválidos." };
  if (!row.ativoEscritorio) return { erro: "O acesso deste escritório está suspenso. Fale com o suporte." };

  await criarSessao(u.id);
  redirect(u.trocarSenha ? "/trocar-senha" : homePara(u.papel));
}

export async function sair() {
  await encerrarSessao();
  redirect("/login");
}

export async function trocarSenha(_prev: { erro?: string } | undefined, form: FormData) {
  const u = await exigirUsuario();
  const atual = String(form.get("atual") ?? "");
  const nova = String(form.get("nova") ?? "");
  const confirma = String(form.get("confirma") ?? "");
  if (nova.length < 8) return { erro: "A nova senha precisa ter ao menos 8 caracteres." };
  if (nova !== confirma) return { erro: "A confirmação não confere." };
  if (nova === atual) return { erro: "Escolha uma senha diferente da atual." };

  const [row] = await db.select({ senhaHash: usuarios.senhaHash }).from(usuarios).where(eq(usuarios.id, u.id));
  if (!row || !(await bcrypt.compare(atual, row.senhaHash))) return { erro: "Senha atual incorreta." };

  await db.update(usuarios).set({ senhaHash: await bcrypt.hash(nova, 10), trocarSenha: false }).where(eq(usuarios.id, u.id));
  redirect(homePara(u.papel));
}

const pedidos = new Map<string, number>();

// "Esqueci minha senha": gera senha provisória e envia só para o e-mail cadastrado (força troca no acesso).
// Resposta sempre genérica (não revela se o e-mail existe). Sem e-mail configurado, nada é alterado
// (evita deixar a pessoa sem acesso). No máximo um pedido por e-mail a cada 10 minutos.
export async function esqueciSenha(_prev: { ok?: string; erro?: string } | undefined, form: FormData) {
  const resposta = { ok: "Se o e-mail estiver cadastrado, você receberá uma senha provisória em instantes. Se não chegar, fale com o escritório." };
  try {
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    if (!z.email().safeParse(email).success || !process.env.RESEND_API_KEY) return resposta;
    const ultimo = pedidos.get(email);
    if (ultimo && Date.now() - ultimo < 10 * 60_000) return resposta;
    pedidos.set(email, Date.now());
    const [row] = await db
      .select({ u: usuarios, e: escritorios })
      .from(usuarios)
      .innerJoin(escritorios, eq(escritorios.id, usuarios.escritorioId))
      .where(eq(usuarios.email, email))
      .limit(1);
    if (!row || !row.u.ativo || !row.e.ativo) return resposta;
    const senha = gerarSenhaTemporaria();
    const mail = await enviarAcesso(row.e, { nome: row.u.nome, email: row.u.email, senhaTemporaria: senha, redefinicao: true });
    // só troca a senha se o e-mail realmente saiu; senão a pessoa ficaria sem acesso
    if (!mail.sent) return resposta;
    await db.update(usuarios).set({ senhaHash: await bcrypt.hash(senha, 10), trocarSenha: true }).where(eq(usuarios.id, row.u.id));
    await db.delete(sessoes).where(eq(sessoes.usuarioId, row.u.id));
    await db.insert(auditoria).values({ usuarioId: row.u.id, escritorioId: row.e.id, acao: "esqueci_senha", entidade: "usuario", entidadeId: row.u.id });
  } catch {
    /* resposta genérica mesmo em falha */
  }
  return resposta;
}
