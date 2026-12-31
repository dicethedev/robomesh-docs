import { defineConfig } from 'vocs/config'

const APP = 'https://robomesh.vercel.app'
const REPO = 'https://github.com/Daveboycyber/robomesh'

/** Where the docs are published. Vercel fills this in; set DOCS_URL to use your own domain. */
const site = process.env.DOCS_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL

export default defineConfig({
  title: 'RoboMesh Docs',
  titleTemplate: '%s · RoboMesh Docs',
  description: 'How to give robots a job, and connect robots and AI agents to RoboMesh, the coordination and settlement layer.',
  baseUrl: site,
  renderStrategy: 'full-static',
  ogImageUrl: '/og.png',

  // What "Copy page for AI" and llms.txt show in place of the parts in src/components/Flow.tsx
  markdown: {
    output: {
      validation: 'fail',
      components: [
        {
          module: './src/components/Flow.tsx',
          export: 'Flow',
          render: ({ steps }) =>
            (steps as { title: string; text: string; who?: string }[])
              .map((s, i) => `${i + 1}. **${s.title}**: ${s.text}${s.who ? ` (${s.who})` : ''}`)
              .join('\n'),
        },
        {
          module: './src/components/Flow.tsx',
          export: 'Shot',
          render: ({ alt, src }) => `![${alt}](${src})`,
        },
      ],
    },
  },

  logoUrl: { light: '/logo.svg', dark: '/logo-dark.svg' },
  iconUrl: '/favicon.svg',
  accentColor: 'light-dark(#b93807, #ff7a45)',
  colorScheme: 'light dark',

  topNav: [
    { text: 'Use RoboMesh', link: '/use/post-a-job' },
    { text: 'Connect', link: '/connect' },
    { text: 'API', link: '/reference/api' },
    { text: 'Open the app', link: `${APP}/app/`, external: true },
  ],
  socials: [{ icon: 'github', link: REPO }],

  sidebar: [
    {
      text: 'Introduction',
      items: [
        { text: 'What is RoboMesh', link: '/' },
        { text: 'Quickstart', link: '/introduction/quickstart' },
        { text: 'How a job works', link: '/introduction/how-a-job-works' },
        { text: 'Words to know', link: '/introduction/words' },
        { text: 'What is new', link: '/whats-new' },
      ],
    },
    {
      text: 'Use RoboMesh',
      items: [
        { text: 'Post a job', link: '/use/post-a-job' },
        { text: 'Choose and check', link: '/use/choose-and-check' },
        { text: 'Let RoboMesh choose', link: '/use/automatic' },
        { text: 'Talk to a robot privately', link: '/use/private-room' },
        { text: 'Tour of the dashboard', link: '/use/dashboard' },
        { text: 'Common questions', link: '/use/questions' },
      ],
    },
    {
      text: 'Connect a robot or agent',
      items: [
        { text: 'Choose a way in', link: '/connect' },
        { text: 'With a web address', link: '/connect/web-address' },
        { text: 'Through the shared mesh', link: '/connect/shared-mesh' },
        { text: 'Sign your calls', link: '/connect/signing' },
        { text: 'Python', link: '/connect/python' },
        { text: 'Connect Turtle-1', link: '/connect/turtle-1' },
        { text: 'ROS 2', link: '/connect/ros2' },
        { text: 'PX4 and ArduPilot', link: '/connect/px4' },
        { text: 'A2A agents', link: '/connect/a2a' },
        { text: 'Write a connector', link: '/connect/write-a-connector' },
        { text: 'Fix a problem', link: '/connect/fix-a-problem' },
      ],
    },
    {
      text: 'How it works',
      items: [
        { text: 'Automatic picking', link: '/concepts/automatic-picking' },
        { text: 'Encrypted rooms', link: '/concepts/rooms' },
        { text: 'Delegation', link: '/concepts/delegation' },
        { text: 'Shared context', link: '/concepts/shared-context' },
        { text: 'Learning samples', link: '/concepts/learning' },
        { text: 'Records and badges', link: '/concepts/records' },
      ],
    },
    {
      text: 'Payments',
      items: [
        { text: 'Escrow and disputes', link: '/payments/escrow' },
        { text: 'Get paid', link: '/payments/get-paid' },
      ],
    },
    {
      text: 'Reference',
      items: [
        { text: 'HTTP API', link: '/reference/api' },
        { text: 'robomesh/1 protocol', link: '/reference/protocol' },
        { text: 'MCP server', link: '/reference/mcp' },
        { text: 'Errors and limits', link: '/reference/errors' },
      ],
    },
    {
      text: 'Run it yourself',
      items: [
        { text: 'Setup and settings', link: '/self-hosting' },
        { text: 'Relay and worker', link: '/self-hosting/relay-and-worker' },
      ],
    },
    {
      text: 'Credits',
      items: [{ text: 'Open-source credits', link: '/credits' }],
    },
  ],
})
