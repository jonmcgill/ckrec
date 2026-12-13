import Link from 'next/link'
import SubPage from '@/app/_components/SubPage'
import { jobs } from './_jobs'

export default function Page() {
  return (
    <SubPage title="Job Postings">
      {jobs.length === 0
        ? <p>There are no open positions at this time</p>
        : jobs.map(job => (
          <article key={job.href}>
            <h2>{job.title}</h2>
            <p>{job.summary}</p>
            <p><Link href={job.href}>See official job posting</Link></p>
          </article>
        ))}
    </SubPage>
  )
}
