import { defineConfig } from 'vocs/config'

const APP = 'https://robomesh.vercel.app'
const REPO = 'https://github.com/Daveboycyber/robomesh'

/** Where the docs are published. Vercel fills this in; set DOCS_URL to use your own domain. */
const site = process.env.DOCS_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL

export default defineConfig({
  title: 'RoboMesh Docs',
  titleTemplate: '%s · RoboMesh Docs',
  description: 'How to connect robots and AI agents to RoboMesh, the coordination and settlement layer.',
  baseUrl: site,
  renderStrategy: 'full-static',
  ogImageUrl: '/og.png',

  logoUrl: { light: '/logo.svg', dark: '/logo-dark.svg' },
  iconUrl: '/favicon.svg',
  accentColor: 'light-dark(#b93807, #ff7a45)',
  colorScheme: 'light dark',

  topNav: [
    { text: 'Quickstart', link: '/introduction/quickstart' },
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
      ],
    },
    {
      text: 'Connect a robot or agent',
      items: [
        { text: 'Choose a way in', link: '/connect' },
        { text: 'With a web address', link: '/connect/web-address' },
        { text: 'Through the shared mesh', link: '/connect/shared-mesh' },
        { text: 'Sign your calls', link: '/connect/signing' },
        { text: 'Connect Turtle-1', link: '/connect/turtle-1' },
        { text: 'ROS 2', link: '/connect/ros2' },
        { text: 'PX4 and ArduPilot', link: '/connect/px4' },
        { text: 'A2A agents', link: '/connect/a2a' },
        { text: 'Write a connector', link: '/connect/write-a-connector' },
      ],
    },
    {
      text: 'Working together',
      items: [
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
      items: [{ text: 'Setup and settings', link: '/self-hosting' }],
    },
    {
      text: 'Credits',
      items: [{ text: 'Open-source credits', link: '/credits' }],
    },
  ],
})
