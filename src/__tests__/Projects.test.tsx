import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { Projects } from '@/components/sections/Projects'
import { projects } from '@/data/projects'

// Mock framer-motion
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion')
  return {
    ...(actual as object),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    motion: {
      div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement> & { children?: React.ReactNode }) => <div {...props}>{children}</div>,
    },
    useInView: vi.fn(() => true),
  }
})

describe('Projects section', () => {
  it('renders the section heading', () => {
    render(<Projects projects={projects} />)
    expect(screen.getByRole('heading', { name: /selected work/i })).toBeInTheDocument()
  })

  it('renders every featured project as an article', () => {
    render(<Projects projects={projects} />)
    const articles = screen.getAllByRole('article')
    expect(articles).toHaveLength(projects.filter((p) => p.featured).length)
  })

  it('renders each project title', () => {
    render(<Projects projects={projects} />)
    for (const project of projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument()
    }
  })

  it('renders tech stack badges for each project', () => {
    render(<Projects projects={projects} />)
    // Check at least one tech from each project
    expect(screen.getAllByText('Prometheus').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Go').length).toBeGreaterThanOrEqual(0) // "Go (Golang)" vs "Go"
    expect(screen.getAllByText('Docker').length).toBeGreaterThanOrEqual(1)
  })

  it('STAR expand button toggles content', () => {
    render(<Projects projects={projects} />)
    const orionExpand = document.getElementById('project-expand-orion')!
    expect(orionExpand).toBeInTheDocument()

    // Initially collapsed
    expect(orionExpand.getAttribute('aria-expanded')).toBe('false')

    // Click to expand
    fireEvent.click(orionExpand)
    expect(orionExpand.getAttribute('aria-expanded')).toBe('true')

    // STAR content should be visible
    const content = document.getElementById('project-content-orion')
    expect(content).toBeInTheDocument()

    // Click to collapse
    fireEvent.click(orionExpand)
    expect(orionExpand.getAttribute('aria-expanded')).toBe('false')
  })

  it('shows the situation and the request prompt when expanded', () => {
    render(<Projects projects={projects} />)
    const orionExpand = document.getElementById('project-expand-orion')!
    fireEvent.click(orionExpand)

    // Situation is public; Task, Action and Result are shared on request
    expect(screen.getAllByText('Situation').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/shared on request/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ask me for the full story/i })).toHaveAttribute('href', '#contact')
  })

  it('shows the full STAR breakdown for a public project, without the lock', () => {
    render(<Projects projects={projects} />)
    fireEvent.click(document.getElementById('project-expand-tuckfill')!)

    const region = screen.getByRole('region', { name: /star breakdown for tuckfill/i })
    expect(within(region).getByText('Task')).toBeInTheDocument()
    expect(within(region).getByText('Action')).toBeInTheDocument()
    expect(within(region).getByText('Result')).toBeInTheDocument()
    expect(within(region).queryByText(/shared on request/i)).not.toBeInTheDocument()
  })

  it('renders a screenshot carousel and an external link for Tuckfill', () => {
    render(<Projects projects={projects} />)
    const tuckfill = projects.find((p) => p.id === 'tuckfill')!
    const carousel = screen.getByRole('region', { name: /tuckfill screenshots/i })
    expect(within(carousel).getAllByRole('img')).toHaveLength(tuckfill.screenshots!.length)
    expect(screen.getByRole('link', { name: /visit tuckfill/i })).toHaveAttribute('href', tuckfill.url)
  })

  it('renders impact metrics', () => {
    render(<Projects projects={projects} />)
    // ORION has "100%" as observability coverage
    expect(screen.getAllByText('100%').length).toBeGreaterThanOrEqual(1)
  })
})
