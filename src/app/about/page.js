import Link from 'next/link'
import Title from '../../../components/Title'

export default function ArchieMcKenzie() {
  return (
    <>
      <Title />
      <main>
      <ul>
        <li>Grew up in <Link href='https://en.wikipedia.org/wiki/Bath,_Somerset' target="_blank">Bath</Link>, England, as well as New Zealand and Kenya</li>
        <li>Studied Computer Science at Princeton</li>
        <li><Link href='https://en.wikipedia.org/wiki/Brian_Kernighan' target='_blank'>Brian Kernighan</Link>'s TA from 2021-24</li>
        <li>Worked for <Link href='https://humanprogress.org' target="_blank">Human Progress</Link> and <Link href="https://pessimistsarchive.org/" target="_blank">Pessimists Archive</Link></li>
        <li>Currently working on <Link href='https://generaltranslation.com' target="_blank">General Translation</Link>, a company which makes AI language tools for students and developers</li>
      </ul>
      <Link href='/'>←</Link>
      </main>
    </>
  )
}
