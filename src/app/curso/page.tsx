import type { Metadata } from 'next'
import Link from 'next/link'
import { CursoForm } from '@/components/landing/CursoForm'
import { IconBuilding, IconCalendar, IconDownload, IconGraduation, IconPlay, IconTarget, IconUsers } from '@/components/landing/Icons'
import { MENTOR } from '@/components/landing/content'
import s from '@/components/landing/landing.module.css'

// Página da campanha do treinamento gratuito (aula gravada): o formulário
// libera o vídeo e avisa o Eliézer (conversão medida como `curso_inscricao`).
const TITLE = 'Treinamento Completo de Licitações Gratuito com Certificado | Departamento LEVE'
const DESCRIPTION =
  'Treinamento completo de licitações, online e totalmente gratuito, com certificado. Quase 3 horas de aula com o engenheiro civil Eliézer Dias. Assista agora.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/curso' },
  openGraph: { type: 'website', locale: 'pt_BR', url: '/curso', siteName: 'Departamento Leve', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const RECEBE = [
  { icon: IconPlay, title: 'Treinamento completo', text: 'Quase 3 horas de aula gravada sobre licitações.' },
  { icon: IconCalendar, title: 'No seu horário', text: 'O vídeo é liberado logo após o cadastro. Pause e continue quando quiser.' },
  { icon: IconGraduation, title: 'Certificado', text: 'Emitido com o nome completo que você informar. Peça pelo WhatsApp após o cadastro.' },
  { icon: IconDownload, title: 'Material em PDF', text: 'Os slides da aula para baixar, consultar e revisar quando quiser.' },
]

const PASSOS = [
  { title: 'Preencha nome completo e WhatsApp', text: 'É gratuito e leva menos de um minuto.' },
  { title: 'Peça seu certificado no WhatsApp', text: 'Envie a mensagem que já deixamos pronta. É por lá que nossa equipe manda o certificado.' },
  { title: 'Assista ao treinamento', text: 'O vídeo no YouTube e o material em PDF são liberados logo após o cadastro.' },
]

const PUBLICO = [
  { icon: IconUsers, title: 'Prestadores de serviço', text: 'Para quem quer vender seus serviços para prefeituras, estados e União.' },
  { icon: IconTarget, title: 'Consultores', text: 'Para quem quer orientar empresas que participam de licitações.' },
  { icon: IconBuilding, title: 'Empresários', text: 'Para quem quer abrir um novo canal de vendas com contratos públicos.' },
]

export default function Curso() {
  const year = new Date().getFullYear()
  const hasMentor = Boolean(MENTOR.name && MENTOR.photo)

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div className={`${s.container} ${s.headerInner}`}>
          <Link href="/" className={s.brand} aria-label="Departamento Leve — página inicial">
            <span className={s.brandMark} aria-hidden="true">
              DL
            </span>
            <span className={s.brandName}>Departamento Leve</span>
          </Link>
          <div className={s.headerActions}>
            <a href="#inscricao" className={`${s.btn} ${s.btn_primary} ${s.btn_sm}`}>
              Assistir grátis
            </a>
          </div>
        </div>
      </header>

      <main id="conteudo">
        <section className={`${s.section} ${s.dark} ${s.hero}`} aria-labelledby="curso-title">
          <div className={`${s.container} ${s.cursoHero}`}>
            <div>
              <p className={s.badge}>
                <span>Online</span>
                <span className={s.dot} aria-hidden="true">
                  •
                </span>
                <span className={s.badgeStrong}>100% gratuito</span>
                <span className={s.dot} aria-hidden="true">
                  •
                </span>
                <span>Com certificado</span>
              </p>
              <h1 id="curso-title" className={s.h1}>
                Treinamento completo de licitações <span className={s.accent}>totalmente gratuito.</span>
              </h1>
              <p className={s.heroLead}>
                Quase 3 horas de aula com o engenheiro civil Eliézer Dias para prestadores de serviço, consultores e empresários que querem disputar contratos
                públicos. Assista agora, no seu horário.
              </p>
            </div>
            <CursoForm />
          </div>
        </section>

        <section className={`${s.section} ${s.light}`} aria-labelledby="recebe-title">
          <div className={s.container}>
            <div className={`${s.sectionHead} ${s.center}`}>
              <p className={s.eyebrow}>O que você recebe</p>
              <h2 id="recebe-title" className={s.h2}>
                Tudo gratuito, do início ao certificado.
              </h2>
            </div>
            <div className={`${s.grid} ${s.grid3} ${s.cursoGrid4}`}>
              {RECEBE.map(({ icon: Icon, title, text }) => (
                <article key={title} className={s.card}>
                  <span className={`${s.iconBox} ${s.iconOrange}`}>
                    <Icon />
                  </span>
                  <h3 className={s.h3}>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.dark}`} aria-labelledby="passos-title">
          <div className={`${s.container} ${s.thanksInner}`}>
            <p className={s.eyebrow}>Como funciona</p>
            <h2 id="passos-title" className={s.h2}>
              Comece em três passos.
            </h2>
            <ol className={`${s.thanksSteps} ${s.cursoSteps}`}>
              {PASSOS.map((p, i) => (
                <li key={p.title} className={s.thanksStep}>
                  <span className={s.thanksNum} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className={s.h3}>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={`${s.ctaRow} ${s.ctaCenter}`}>
              <a href="#inscricao" className={`${s.btn} ${s.btn_primary} ${s.btn_lg}`}>
                Quero assistir gratuitamente
              </a>
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.light}`} aria-labelledby="publico-title">
          <div className={s.container}>
            <div className={`${s.sectionHead} ${s.center}`}>
              <p className={s.eyebrow}>Para quem é</p>
              <h2 id="publico-title" className={s.h2}>
                Para quem quer vender para o maior cliente do Brasil.
              </h2>
            </div>
            <div className={`${s.grid} ${s.grid3}`}>
              {PUBLICO.map(({ icon: Icon, title, text }) => (
                <article key={title} className={s.card}>
                  <span className={`${s.iconBox} ${s.iconOrange}`}>
                    <Icon />
                  </span>
                  <h3 className={s.h3}>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {hasMentor && (
          <section className={`${s.section} ${s.dark} ${s.metodo}`} aria-labelledby="mentor-title">
            <div className={s.container}>
              <div className={`${s.mentor} ${s.cursoMentor}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- foto estática em /public */}
                <img src={MENTOR.photo} alt={`Foto de ${MENTOR.name}`} className={s.mentorPhoto} width={720} height={960} loading="lazy" />
                <div>
                  <p className={s.eyebrow}>Quem ministra o treinamento?</p>
                  <h2 id="mentor-title" className={s.mentorName}>
                    Conheça {MENTOR.name}
                  </h2>
                  <p className={s.mentorRole}>{MENTOR.role}</p>
                  {MENTOR.bio.map((p) => (
                    <p key={p} className={s.mentorBio}>
                      {p}
                    </p>
                  ))}
                  <p className={s.mentorClosing}>{MENTOR.closing}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className={`${s.section} ${s.dark} ${s.final}`} aria-labelledby="final-title">
          <div className={`${s.container} ${s.narrow} ${s.center}`}>
            <h2 id="final-title" className={s.h2}>
              Comece 2027 preparado para disputar contratos públicos.
            </h2>
            <p className={s.lead}>Treinamento completo de licitações, online, totalmente gratuito e com certificado.</p>
            <div className={`${s.ctaRow} ${s.ctaCenter}`}>
              <a href="#inscricao" className={`${s.btn} ${s.btn_primary} ${s.btn_lg}`}>
                Assistir ao treinamento grátis
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${s.footer} ${s.footerPlain}`}>
        <div className={`${s.container} ${s.copy}`}>
          © {year} Departamento Leve. Todos os direitos reservados. <Link href="/">Conheça a plataforma</Link>
        </div>
      </footer>
    </div>
  )
}
