'use client'

import { useEffect, useRef, useState } from 'react'
import { getOrigem, track } from './analytics'
import { IconDownload, IconPlay, IconWhatsApp } from './Icons'
import { whatsappCursoUrl } from './links'
import s from './landing.module.css'

// Formulário do treinamento gratuito: depois do envio, incentiva o inscrito a
// iniciar a conversa no WhatsApp e libera o vídeo e o material em PDF. `curso_inscricao` é a conversão da campanha (sem dados pessoais).
export function CursoForm() {
  const [status, setStatus] = useState<'idle' | 'enviando'>('idle')
  const [erro, setErro] = useState('')
  const [inscrito, setInscrito] = useState<{ nome: string; videoUrl: string; materialUrl?: string } | null>(null)
  const prontoRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (inscrito) prontoRef.current?.focus()
  }, [inscrito])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'enviando') return
    setErro('')
    setStatus('enviando')
    const dados = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch('/api/curso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...dados, origem: getOrigem() }),
      })
      const json = (await res.json()) as { videoUrl?: string; materialUrl?: string; erro?: string }
      if (!res.ok || !json.videoUrl) {
        setErro(json.erro || 'Não foi possível enviar. Tente novamente.')
        setStatus('idle')
        return
      }
      track('curso_inscricao')
      setInscrito({ nome: String(dados.nome).replace(/\s+/g, ' ').trim(), videoUrl: json.videoUrl, materialUrl: json.materialUrl })
    } catch {
      setErro('Não foi possível enviar. Verifique sua conexão e tente novamente.')
      setStatus('idle')
    }
  }

  if (inscrito) {
    return (
      <div id="inscricao" className={s.cursoForm}>
        <h2 ref={prontoRef} tabIndex={-1} className={s.h3}>
          Inscrição feita! Agora peça seu certificado.
        </h2>
        <p>Envie a mensagem que já deixamos pronta no WhatsApp. É por lá que nossa equipe manda o seu certificado.</p>
        <a
          href={whatsappCursoUrl(inscrito.nome)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${s.btn} ${s.btn_primary} ${s.btn_lg}`}
          onClick={() => track('curso_whatsapp_click')}
        >
          <IconWhatsApp className={s.btnIcon} />
          <span>Pedir meu certificado</span>
          <span className={s.srOnly}> (abre o WhatsApp em nova aba)</span>
        </a>
        <p>Depois, volte aqui e assista ao treinamento:</p>
        <a href={inscrito.videoUrl} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btn_secondaryLight} ${s.btn_lg}`} onClick={() => track('curso_video_click')}>
          <IconPlay className={s.btnIcon} />
          <span>Assistir ao treinamento</span>
          <span className={s.srOnly}> (abre o YouTube em nova aba)</span>
        </a>
        {inscrito.materialUrl && (
          <a
            href={inscrito.materialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${s.btn} ${s.btn_secondaryLight} ${s.btn_lg}`}
            onClick={() => track('curso_material_click')}
          >
            <IconDownload className={s.btnIcon} />
            <span>Baixar o material em PDF</span>
            <span className={s.srOnly}> (abre em nova aba)</span>
          </a>
        )}
      </div>
    )
  }

  return (
    <form id="inscricao" className={s.cursoForm} onSubmit={onSubmit} aria-labelledby="inscricao-title">
      <h2 id="inscricao-title" className={s.h3}>
        Parabéns! Você vai receber um treinamento completo de licitações totalmente gratuito.
      </h2>
      <p>Preencha seu nome completo para receber o certificado.</p>
      <label className={s.cursoField}>
        Nome completo
        <input name="nome" type="text" autoComplete="name" required maxLength={120} placeholder="Como deve sair no certificado" />
      </label>
      <label className={s.cursoField}>
        WhatsApp
        <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" required maxLength={20} placeholder="(11) 99999-9999" />
      </label>
      <input name="site" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className={s.srOnly} />
      {erro && (
        <p role="alert" className={s.cursoErro}>
          {erro}
        </p>
      )}
      <button type="submit" className={`${s.btn} ${s.btn_primary} ${s.btn_lg}`} disabled={status === 'enviando'}>
        {status === 'enviando' ? 'Enviando...' : 'Quero meu treinamento grátis'}
      </button>
      <p className={s.cursoFormNote}>Ao enviar, você concorda em ser contatado pelo WhatsApp pela equipe do Departamento LEVE, inclusive para receber o certificado.</p>
    </form>
  )
}
