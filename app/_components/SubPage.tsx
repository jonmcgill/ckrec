import Link from 'next/link'
import { Logo } from './Logo'
import { getContentMarkdown } from '../util'
import '@/app/_css/cssSubPage.css'

type SubPageProps = {
  title: string
  metaUrl?: string
  children?: React.ReactNode
  noFirstLetter?: boolean
}

export default async function SubPage(props: SubPageProps) {
  const htmlContent = props.metaUrl
    ? (await getContentMarkdown(props.metaUrl)).htmlContent
    : null

  return (
    <>
      <header className="sub">
        <div className="header-bg" />
        <div className="header-overlay" />
        <div className="header-content">
          <div className="header-sub">
            <Link href="/">
              <Logo shadow />
            </Link>
            <h1 className="prim text-light text-shadow">
              {props.title}
            </h1>
            <div className="line" />
            <div />
            <span className="cross text-light text-shadow">
              ♱
            </span>
          </div>
        </div>
      </header>
      <main className="sub bg-content">
        <section className="content-wrap has-links-dark">
          {htmlContent
            ? <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
            : props.children}
        </section>
        <div className="cross">♱</div>
      </main>
    </>
  )
}
