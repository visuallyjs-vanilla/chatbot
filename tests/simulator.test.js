import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getNextNodeFromPort, suggestAiChoice } from '../src/simulator/engine.js'

const graph = JSON.parse(readFileSync(new URL('../public/dataset.json', import.meta.url)))
for (const [id, reply, branch] of [
  ['ai_triage', 'I need a refund', 'billing'],
  ['ai_triage', 'My device is broken', 'tech'],
  ['ai_diagnostic', 'It is frozen', 'simple']
]) {
  test(`${id} suggests a connected ${branch} branch`, () => {
    const step = graph.nodes.find(node => node.id === id)
    const suggested = suggestAiChoice(step.choices, reply)
    assert.equal(suggested.id, branch)
    assert.ok(getNextNodeFromPort(graph, step.id, suggested.id))
  })
}
