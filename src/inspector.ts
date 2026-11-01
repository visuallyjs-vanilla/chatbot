import {
    isNode,
    isPort,
    VanillaInspector,
    type Surface,
    type Base
} from "@visuallyjs/browser-ui"

import {
    ACTION_TEST, ACTION_MESSAGE, ACTION_AI, ACTION_CHOICE, ACTION_INPUT, START, END
} from "./constants"

const CHOICE_PORT = "choicePort"
const EDGE = "edge"

const inspectorTemplates:Record<string, string> = {
    [ACTION_AI]: `<div class="vjs-chatbot-inspector"><span>Node Label:</span><input type="text" vjs-att="label"/><span>Model Selection:</span><select vjs-att="model"><option value="gpt-4o">gpt-4o</option><option value="gpt-4o-mini">gpt-4o-mini</option><option value="claude-3-5-sonnet">claude-3-5-sonnet</option><option value="custom-llm-api">custom-llm-api</option></select><span>System Prompt:</span><textarea vjs-att="systemPrompt" rows="3"/><span>User Prompt / Input Binding:</span><textarea vjs-att="userPrompt" rows="3"/><span>Temperature:</span><input type="range" vjs-att="temperature" min="0" max="1" step="0.1"/><span>Max Tokens:</span><input type="number" vjs-att="maxTokens"/><span>Output Variable:</span><input type="text" vjs-att="outputVariable"/></div>`,
    [ACTION_MESSAGE]: `
        <div class="vjs-chatbot-inspector">
            <span>Message:</span>
            <input type="text" vjs-att="message" placeholder="message" vjs-focus="true" />
        </div>
    `,
    [ACTION_CHOICE]: `
        <div class="vjs-chatbot-inspector">
            <span>Message:</span>
            <input type="text" vjs-att="message" placeholder="message" vjs-focus="true" />
        </div>
    `,
    [ACTION_TEST]: `
        <div class="vjs-chatbot-inspector">
            <span>Message:</span>
            <input type="text" vjs-att="message" placeholder="message" vjs-focus="true" />
        </div>
    `,
    [ACTION_INPUT]: `
        <div class="vjs-chatbot-inspector">
            <span>Message:</span>
            <input type="text" vjs-att="message" placeholder="message" />
            <span>Prompt:</span>
            <input type="text" vjs-att="prompt" placeholder="prompt" />
        </div>
    `,
    [CHOICE_PORT]: `
        <div class="vjs-chatbot-inspector">
            <span>Label:</span>
            <input type="text" vjs-att="label" vjs-focus="true" placeholder="enter label..." />
        </div>
    `,
    [EDGE]: `
        <div class="vjs-chatbot-inspector">
            <div>Label</div>
            <input type="text" vjs-att="label" vjs-focus="true" />
        </div>
    `
}

export class ChatbotInspector extends VanillaInspector {
    constructor(surface: Surface, container: HTMLElement) {
        super({
            ui: surface,
            container,
            templateResolver: (obj: Base) => {
                if (isNode(obj)) {
                    const type = obj.data.type
                    if (type === START || type === END) {
                        return ""
                    }
                    return inspectorTemplates[type] || ""
                } else if (isPort(obj)) {
                    return inspectorTemplates[CHOICE_PORT]
                } else if (obj.objectType === "Edge") {
                    return inspectorTemplates[EDGE]
                } else {
                    return ""
                }
            }
        })
    }
}
