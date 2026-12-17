import { after, NextResponse } from 'next/server'
import { YOUTUBE_VIDEO_ID } from '@/components/landing/links'

// Inscrição do treinamento gratuito (/curso): devolve o link do vídeo e, se a
// API de envio estiver configurada, avisa a equipe no WhatsApp. O link não listado fica só no servidor e aparece
// apenas para quem envia o formulário.
// Fora de produção, sem o link do curso, usa o vídeo de apresentação para a prévia funcionar.
const VIDEO_URL = process.env.CURSO_VIDEO_URL || (process.env.VERCEL_ENV !== 'production' ? `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}` : '')
const API_URL = process.env.CURSO_WHATSAPP_API_URL || ''
const API_TOKEN = process.env.CURSO_WHATSAPP_API_TOKEN || ''
const NOTIFY_NUMBER = process.env.CURSO_NOTIFY_NUMBER || ''

type Lead = { nome: string; whatsapp: string }

const limpar = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')

// DDD + número, com ou sem o 55. Devolve no formato 55DDDNÚMERO.
function normalizarWhatsapp(v: unknown) {
  let d = limpar(v, 30).replace(/\D/g, '')
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2)
  return /^[1-9]{2}9?\d{8}$/.test(d) ? `55${d}` : ''
}

// `number` e `body` seguem a API de envio do CRM; `lead` atende webhooks (n8n).
async function avisar(lead: Lead) {
  const body = `*Nova inscrição no treinamento gratuito*\n\nNome: ${lead.nome}\nWhatsApp: https://wa.me/${lead.whatsapp}\n\nEnviar o certificado para este contato.`
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(API_TOKEN ? { Authorization: `Bearer ${API_TOKEN}` } : {}) },
      body: JSON.stringify({ number: NOTIFY_NUMBER, body, lead }),
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
  } catch (err) {
    // O contato vai para o log da Vercel para o lead não se perder.
    console.error('[curso] aviso não enviado:', err instanceof Error ? err.message : err, JSON.stringify(lead))
  }
}

export async function POST(req: Request) {
  const dados = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!dados) return NextResponse.json({ erro: 'Dados inválidos.' }, { status: 400 })

  const nome = limpar(dados.nome, 120)
  const whatsapp = normalizarWhatsapp(dados.whatsapp)
  if (nome.split(' ').length < 2) return NextResponse.json({ erro: 'Informe seu nome completo. Ele vai no certificado.' }, { status: 400 })
  if (!whatsapp) return NextResponse.json({ erro: 'Informe um WhatsApp válido, com DDD.' }, { status: 400 })

  if (!VIDEO_URL) {
    console.error('[curso] falta CURSO_VIDEO_URL no ambiente')
    return NextResponse.json({ erro: 'A inscrição está indisponível no momento. Tente novamente mais tarde.' }, { status: 503 })
  }

  // Campo invisível: só robôs preenchem. Responde igual, sem avisar.
  if (!dados.site && API_URL && NOTIFY_NUMBER) after(() => avisar({ nome, whatsapp }))
  return NextResponse.json({ videoUrl: VIDEO_URL })
}
