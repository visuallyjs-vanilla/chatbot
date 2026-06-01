import {
    isNode,
    isPort,
    VanillaInspector,
    type Surface,
    type Base
} from "@visuallyjs/browser-ui"

import {
    ACTION_TEST, ACTION_MESSAGE, ACTION_CHOICE, ACTION_INPUT, START, END
} from "./constants"

const CHOICE_PORT = "choicePort"
const EDGE = "edge"

const inspectorTemplates:Record<string, string> = {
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
