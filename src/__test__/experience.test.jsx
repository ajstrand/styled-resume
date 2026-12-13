import { expect, test } from 'vitest'
import { render, within } from '@testing-library/preact'
import '@testing-library/jest-dom/vitest'
import ExperienceSection from '../components/ExperienceSection'

const jobs = [
  {
    companyName: 'Example Company',
    dateRange: '2021 - Present',
    jobTitle: 'Engineer',
    jobDescription: [{ text: 'Built an application' }, { text: 'Reviewed changes' }]
  },
  {
    companyName: 'Example Company',
    dateRange: '2019 - 2021',
    jobTitle: 'Developer'
  }
]

test.each([
  ['single-column', false],
  ['multi-column', true]
])('renders job details and tasks in the %s layout', (_layout, multiColumn) => {
  const { container } = render(<ExperienceSection config={jobs} multiColumn={multiColumn} />)
  const entries = Array.from(container.children)

  expect(entries).toHaveLength(2)
  for (const [index, entry] of entries.entries()) {
    const job = jobs[index]
    expect(within(entry).getByText(job.companyName)).toBeInTheDocument()
    expect(within(entry).getByText(multiColumn ? `${job.jobTitle},` : job.jobTitle)).toBeInTheDocument()
    expect(within(entry).getByText(multiColumn ? `- ${job.dateRange}` : job.dateRange)).toBeInTheDocument()
    const list = within(entry).getByRole('list')
    const tasks = within(list).queryAllByRole('listitem')
    expect(tasks).toHaveLength(job.jobDescription?.length ?? 0)
    job.jobDescription?.forEach((task, taskIndex) => {
      expect(tasks[taskIndex]).toHaveTextContent(task.text)
    })
  }
})
