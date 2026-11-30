import { renderToString } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { appRouteTree } from '../src/routes'

type Case = {
  url: string
  /** Text that must appear in the output — guards against a route silently 404ing. */
  expect: string
}

const cases: Case[] = [
  { url: '/', expect: 'Air-Gapped Notes' },
  { url: '/work', expect: 'SmartQueue LTE' },
  { url: '/work/air-gapped-notes', expect: 'privacy-first' },
  {
    url: '/work/autonomous-portfolio-agent',
    expect: 'Autonomous Portfolio Management Agent',
  },
  { url: '/work/smartqueue-lte', expect: 'SmartQueue LTE' },
  { url: '/resume', expect: 'The Copperbelt University' },
  { url: '/nope', expect: 'Not found' },
]

let failed = 0

for (const testCase of cases) {
  try {
    const router = createMemoryRouter(appRouteTree, {
      initialEntries: [testCase.url],
    })
    const html = renderToString(<RouterProvider router={router} />)

    const hasContent = html.includes(testCase.expect)
    if (!hasContent) failed += 1

    console.log(
      `${hasContent ? 'ok  ' : 'FAIL'} ${testCase.url.padEnd(36)} ${html.length} bytes`,
    )
    if (!hasContent) {
      console.error(`     missing expected text: "${testCase.expect}"`)
    }
  } catch (error) {
    failed += 1
    console.error(`FAIL ${testCase.url}`, error)
  }
}

if (failed > 0) {
  console.error(`\n${failed} case(s) failed`)
  process.exit(1)
}

console.log('\nAll routes rendered the expected content.')
