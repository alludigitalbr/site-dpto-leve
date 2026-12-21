import { after, NextResponse } from 'next/server'

// Inscrição do treinamento gratuito (/curso): grava o contato no painel da
// plataforma (Admin → Leads do Curso) e devolve os links do vídeo e do material em PDF. O link não
// listado não vai no código da página: só recebe quem envia o formulário.
const VIDEO_URL = process.env.CURSO_VIDEO_URL || 'https://youtu.be/-xZSZgipznI'
const MATERIAL_URL = '/material/treinamento-leve.pdf'
const LEADS_URL = process.env.LEADS_URL || ''
const LEADS_SECRET = process.env.LEADS_SECRET || ''

type Lead = { nome: string; whatsapp: string; origem: string }

const limpar = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')

// DDD + número, com ou sem o 55. Devolve no formato 55DDDNÚMERO.
function normalizarWhatsapp(v: unknown) {
  let d = limpar(v, 30).replace(/\D/g, '')
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2)
  return /^[1-9]{2}9?\d{8}$/.test(d) ? `55${d}` : ''
}

// Resumo legível da origem do tráfego, montado com os UTMs da visita.
function resumirOrigem(v: unknown) {
  const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>
  const fonte = limpar(o.utm_source, 60) || (o.gclid ? 'Google Ads' : o.fbclid ? 'Facebook/Instagram' : '')
  return [fonte, limpar(o.utm_campaign, 100)].filter(Boolean).join(' · ')
}

async function gravar(lead: Lead) {
  try {
    if (!LEADS_URL || !LEADS_SECRET) throw new Error('faltam LEADS_URL e LEADS_SECRET')
    const res = await fetch(LEADS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${LEADS_SECRET}` },
      body: JSON.stringify(lead),
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
  } catch (err) {
    // O contato vai para o log da Vercel para o lead não se perder.
    console.error('[curso] inscrição não gravada:', err instanceof Error ? err.message : err, JSON.stringify(lead))
  }
}

export async function POST(req: Request) {
  const dados = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!dados) return NextResponse.json({ erro: 'Dados inválidos.' }, { status: 400 })

  const nome = limpar(dados.nome, 120)
  const whatsapp = normalizarWhatsapp(dados.whatsapp)
  if (nome.split(' ').length < 2) return NextResponse.json({ erro: 'Informe seu nome completo. Ele vai no certificado.' }, { status: 400 })
  if (!whatsapp) return NextResponse.json({ erro: 'Informe um WhatsApp válido, com DDD.' }, { status: 400 })

  // Campo invisível: só robôs preenchem. Responde igual, sem gravar.
  if (!dados.site) after(() => gravar({ nome, whatsapp, origem: resumirOrigem(dados.origem) }))
  return NextResponse.json({ videoUrl: VIDEO_URL, materialUrl: MATERIAL_URL })
}
