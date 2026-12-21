import { START } from "../constants.js"

/**
 * Pure graph traversal helpers for stepping through a VisuallyJS chatbot dataset.
 */
export function findStartNode(graph) {
    return (graph?.nodes || []).find((n) => n.type === START) || null
}

export function getNodeById(graph, id) {
    return (graph?.nodes || []).find((n) => n.id === id) || null
}

export function getNextNodeFromNode(graph, nodeId) {
    const edge = (graph?.edges || []).find((e) => e.source === nodeId)
    if (!edge) return null
    const targetId = edge.target.split(".")[0]
    return getNodeById(graph, targetId)
}

export function getNextNodeFromPort(graph, nodeId, portId) {
    const key = `${nodeId}.${portId}`
    const edge = (graph?.edges || []).find((e) => e.source === key)
    if (!edge) return null
    const targetId = edge.target.split(".")[0]
    return getNodeById(graph, targetId)
}

/**
 * Best-effort local heuristic for AI Agent nodes so the simulator can suggest a matching branch
 * based on the user's most recent input without needing an external LLM API key.
 */
export function suggestAiChoice(choices = [], lastUserInput = "") {
    if (!choices.length) return null
    const text = (lastUserInput || "").toLowerCase()
    if (!text) return choices[0]

    const keywordMap = {
        billing: ["bill", "invoice", "charge", "payment", "refund", "card", "pay"],
        tech: ["tech", "error", "bug", "crash", "broken", "device", "wifi", "laptop", "phone", "restart", "slow"],
        sales: ["buy", "price", "pricing", "plan", "upgrade", "quote", "sales", "demo"],
        simple: ["restart", "reboot", "freeze", "frozen", "slow", "stuck"],
        complex: ["smoke", "cracked", "water", "dead", "hardware", "broken", "burn"]
    }

    for (const choice of choices) {
        const label = (choice.label || "").toLowerCase()
        const id = (choice.id || "").toLowerCase()
        if (label && text.includes(label)) return choice
        const keywords = keywordMap[id] || []
        if (keywords.some((kw) => text.includes(kw))) return choice
    }

    return choices[choices.length - 1]
}
