import { ACTION_AI, ACTION_CHOICE, ACTION_INPUT, ACTION_MESSAGE, ACTION_TEST, START, END } from "./constants"

export const nodeTemplates = {
    [ACTION_AI]: `<div class="vjs-chatbot-ai" data-vjs-target="true"><div class="vjs-delete"/><div class="vjs-chatbot-ai-header"><span class="vjs-chatbot-ai-icon">✨</span><span class="vjs-chatbot-ai-title">{{label || 'AI Prompt / Agent'}}</span></div><div class="vjs-chatbot-ai-body"><r-each in="choices" key="id"><div class="vjs-chatbot-choice-option" data-vjs-source="true" data-vjs-port-type="choice" data-vjs-port="{{id}}">{{label}}</div></r-each></div></div>`,
    [START]: `
        <div class="vjs-chatbot-start" data-vjs-source="true">
            <div class="vjs-chatbot-start-icon"/>
        </div>
    `,
    [END]: `
        <div class="vjs-chatbot-end" data-vjs-target="true">
            <div class="vjs-chatbot-end-icon"/>
        </div>
    `,
    [ACTION_MESSAGE]: `
        <div class="vjs-chatbot-message" data-vjs-target="true">
            <div class="vjs-delete"/>
            {{message}}
            <div class="vjs-chatbot-connect" data-vjs-source="true"/>
        </div>
    `,
    [ACTION_INPUT]: `
        <div class="vjs-chatbot-input" data-vjs-target="true">
            <div class="vjs-delete"/>
            {{message}}
            <textarea rows="5" cols="10" placeholder="{{prompt}}"/>
            <div class="vjs-chatbot-connect" data-vjs-source="true"/>
        </div>
    `,
    [ACTION_CHOICE]: `
        <div class="vjs-chatbot-choice" data-vjs-target="true">
            <div class="vjs-delete"/>
            <span style="padding:0.5rem">{{message}}</span>
            <div class="vjs-choice-add"/>
            <r-each in="choices" key="id">
                <div class="vjs-chatbot-choice-option" data-vjs-source="true" data-vjs-port-type="choice" data-vjs-port="{{id}}">
                    {{label}}
                    <div class="vjs-choice-delete"/>
                </div>
            </r-each>
        </div>
    `,
    [ACTION_TEST]: `
        <div class="vjs-chatbot-test" data-vjs-target="true">
            <div class="vjs-delete"/>
            <span style="padding:0.5rem">{{message}}</span>
            <div class="vjs-choice-add"/>
            <r-each in="choices" key="id">
                <div class="vjs-chatbot-choice-option" data-vjs-source="true" data-vjs-port-type="choice" data-vjs-port="{{id}}">
                    {{label}}
                    <div class="vjs-choice-delete"/>
                </div>
            </r-each>
        </div>
    `
}

// export function createNodeActions(model: any) {
//     return {
//         removeNode: (vertex: Node) => {
//             model.removeNode(vertex)
//         },
//         addChoice: (vertex: Node) => {
//             const p = model.addPort(vertex, {
//                 id: uuid(),
//                 label: vertex.data.type === ACTION_TEST ? "Result" : "Choice"
//             })
//             setTimeout(() => model.setSelection(p))
//         },
//         removeChoice: (event: Event, vertex: Node, port: Port) => {
//             event.stopPropagation()
//             model.removePort(vertex, port.id)
//         },
//         inspectChoice: (port: Port) => {
//             model.setSelection(port)
//         }
//     }
// }
