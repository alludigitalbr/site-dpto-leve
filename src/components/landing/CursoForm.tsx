'use client'

import { useState } from 'react'
import { track } from './analytics'
import s from './landing.module.css'

// Formulário do treinamento gratuito: envia nome e WhatsApp e segue para o
// vídeo. `curso_inscricao` é a conversão da campanha (sem dados pessoais).
export function CursoForm() {
  const [status, setStatus] = useState<'idle' | 'enviando'>('idle')
  const [erro, setErro] = useState('')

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
        body: JSON.stringify(dados),
      })
      const json = (await res.json()) as { videoUrl?: string; erro?: string }
      if (!res.ok || !json.videoUrl) {
        setErro(json.erro || 'Não foi possível enviar. Tente novamente.')
        setStatus('idle')
        return
      }
      const { videoUrl } = json
      track('curso_inscricao')
      // Pequena espera para o evento sair antes de trocar de página.
      setTimeout(() => {
        window.location.assign(videoUrl)
        setStatus('idle')
      }, 500)
    } catch {
      setErro('Não foi possível enviar. Verifique sua conexão e tente novamente.')
      setStatus('idle')
    }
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
        {status === 'enviando' ? 'Abrindo o treinamento...' : 'Assistir ao treinamento grátis'}
      </button>
      <p className={s.cursoFormNote}>Ao enviar, você concorda em ser contatado pelo WhatsApp pela equipe do Departamento LEVE, inclusive para receber o certificado.</p>
    </form>
  )
}
