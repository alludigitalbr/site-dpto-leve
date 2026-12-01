import type { Metadata } from 'next'
import Link from 'next/link'
import { Cta } from '@/components/landing/Cta'
import { IconBuilding, IconCalendar, IconFileCheck, IconGraduation, IconHardHat, IconInfo, IconUsers } from '@/components/landing/Icons'
import { MENTOR } from '@/components/landing/content'
import s from '@/components/landing/landing.module.css'

// Página da campanha do curso gratuito: leva o visitante à comunidade do
// curso no WhatsApp (clique medido como `curso_grupo_click`).
// Data da aula ao vivo. Atualizar (ou remover o destaque) depois que passar.
const DATA_AULA = 'Sábado, 12/12, às 9h'

const TITLE = 'Curso de Licitação Gratuito, Ao Vivo e com Certificado | Departamento LEVE'
const DESCRIPTION =
  'Curso completo de licitações online, ao vivo e 100% gratuito, com certificado. Sábado, 12/12, às 9h, com o engenheiro civil Eliézer Dias. Entre na comunidade.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/curso' },
  openGraph: { type: 'website', locale: 'pt_BR', url: '/curso', siteName: 'Departamento Leve', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const RECEBE = [
  { icon: IconCalendar, title: 'Aulas ao vivo e online', text: 'Assista de onde estiver e tire suas dúvidas durante as aulas.' },
  { icon: IconGraduation, title: 'Certificado', text: 'Receba o certificado de participação no curso.' },
  { icon: IconFileCheck, title: 'Materiais em PDF', text: 'Os materiais de apoio são enviados na comunidade do curso.' },
  { icon: IconUsers, title: 'Comunidade no WhatsApp', text: 'Avisos das aulas, links de acesso e conteúdos em um só lugar.' },
]

const PASSOS = [
  { title: 'Entre na comunidade do curso', text: 'Clique no botão e entre no grupo do WhatsApp. É gratuito.' },
  { title: 'Receba o link da aula e os materiais', text: `Aula ao vivo: ${DATA_AULA.toLowerCase()} (horário de Brasília). O link de acesso e os PDFs são enviados na comunidade.` },
  {
    title: 'Aprenda licitações na prática',
    text: 'Veja como participar de licitações e como a plataforma Departamento LEVE, com inteligência artificial, facilita cada etapa.',
  },
  { title: 'Receba seu certificado', text: 'Ao concluir o curso, você recebe o certificado.' },
]

const PUBLICO = [
  { icon: IconHardHat, title: 'Engenheiros e arquitetos', text: 'Para quem quer disputar obras e serviços de engenharia com órgãos públicos.' },
  { icon: IconBuilding, title: 'Empreendedores e empresários', text: 'Para quem quer abrir um novo canal de vendas e faturar com contratos públicos.' },
  { icon: IconUsers, title: 'Prestadores de serviço', text: 'Para quem quer vender seus serviços para prefeituras, estados e União.' },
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
            <Cta kind="grupo" section="header" size="sm" variant="primary">
              Entrar no grupo
            </Cta>
          </div>
        </div>
      </header>

      <main id="conteudo">
        <section className={`${s.section} ${s.dark} ${s.hero}`} aria-labelledby="curso-title">
          <div className={`${s.container} ${s.heroCenter}`}>
            <p className={s.badge}>
              <span>Ao vivo</span>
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
              Curso completo de licitações <span className={s.accent}>ao vivo e 100% gratuito.</span>
            </h1>
            <p className={s.heroLead}>
              Pela primeira vez no Departamento LEVE. Engenheiro, arquiteto, empreendedor, empresário ou prestador de serviço: comece 2027 preparado para
              disputar contratos públicos e faturar mais.
            </p>
            <p className={s.cursoDate}>
              <IconCalendar className={s.cursoDateIcon} />
              <span>
                <span className={s.cursoDateLabel}>Aula ao vivo</span>
                <strong className={s.cursoDateWhen}>{DATA_AULA}</strong>
                <span className={s.cursoDateTz}>horário de Brasília</span>
              </span>
            </p>
            <div className={`${s.ctaRow} ${s.ctaCenter}`}>
              <Cta kind="grupo" section="hero" size="lg" variant="primary">
                Entrar na comunidade do curso
              </Cta>
            </div>
            <p className={s.trialNote}>
              <IconInfo className={s.noteIcon} />
              <span>Aula online com certificado, ministrada pelo engenheiro civil Eliézer Dias. O link da aula e os PDFs são enviados na comunidade.</span>
            </p>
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
              Do grupo ao certificado em quatro passos.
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
              <Cta kind="grupo" section="passos" size="lg" variant="primary">
                Quero participar gratuitamente
              </Cta>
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
                  <p className={s.eyebrow}>Quem ministra o curso?</p>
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
            <p className={s.lead}>
              Curso completo de licitações, ao vivo, online e com certificado. <strong className={s.accent}>{DATA_AULA}.</strong> A entrada na comunidade é
              gratuita.
            </p>
            <div className={`${s.ctaRow} ${s.ctaCenter}`}>
              <Cta kind="grupo" section="cta_final" size="lg" variant="primary">
                Entrar na comunidade do curso
              </Cta>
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
