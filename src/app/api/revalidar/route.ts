import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

// Atualiza o horário na hora, sem esperar as 6 horas.
// Acesse: https://www.cyanjaguariuna.com.br/api/revalidar?chave=SUA_CHAVE
// A chave é a variável de ambiente REVALIDATE_SECRET configurada na Vercel.
export async function GET(request: Request) {
  const chave = new URL(request.url).searchParams.get("chave");
  if (!process.env.REVALIDATE_SECRET || chave !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, erro: "Chave inválida" }, { status: 401 });
  }
  revalidatePath("/");
  return NextResponse.json({ ok: true, mensagem: "Horário será atualizado na próxima visita." });
}
