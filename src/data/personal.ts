export const personal = {
  name: 'Rizky Milan Alpasya Wijaksono',
  shortName: 'Rizky Milan',
  role: 'Software Engineer & Site Reliability Engineer',
  tagline: 'Building resilient full-stack systems, from banking platforms to browser tools.',
  bio: `I'm a full-stack software engineer based in Jakarta, Indonesia, with a passion for building systems that don't break under pressure. My journey started in 2019 with native PHP and has grown through backend engineering with Ruby on Rails and Go, and into Site Reliability Engineering — building the observability platforms that keep production healthy. Today I build Digital Trade and Bank Guarantee platforms for a national bank, and ship Tuckfill, my own browser extension, on the side.`,
  evolution: 'Web Dev → Junior Software Engineer → Software Engineer',
  email: 'rizkymilanalp@gmail.com',
  github: 'https://github.com/rmaw22',
  linkedin: 'https://linkedin.com/in/rizkymilanalpasya',
  x: 'https://x.com/milandev_',
  thread: 'https://www.threads.com/@milansocial.sayshi',
  location: 'Jakarta, Indonesia',
  resumeUrl: 'mailto:rizkymilanalp@gmail.com?subject=Resume%20Request%20%E2%80%94%20Rizky%20Milan&body=Hi%20Rizky%2C%0A%0AI%20visited%20your%20portfolio%20and%20would%20love%20to%20receive%20your%20latest%20resume.%0A%0AThank%20you!',
  avatarUrl: 'https://ui-avatars.com/api/?name=Rizky+Milan&size=400&background=18181B&color=FAFAFA&bold=true&format=png',
  stats: {
    projectsCompleted: 68,
    completionRate: 88,
    yearsExperience: 5,
    domainsOwned: 3,
  },
} as const

// `as const` keeps literal types; components take the widened shape so tests can pass fixtures.
type Widen<T> = T extends string ? string : T extends number ? number : { -readonly [K in keyof T]: Widen<T[K]> }
export type Personal = Widen<typeof personal>
