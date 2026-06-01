import { nodeTypes, ACTION_CHOICE, ACTION_INPUT, ACTION_MESSAGE, ACTION_TEST } from "./constants";
import {Surface, Palette, type BrowserElement} from "@visuallyjs/browser-ui";

// the template for the palette's content. You can also draw this out statically in your HTML.
// The template syntax here is the same as for nodes/groups.
const paletteTemplate = `
    <r-each in="nodeTypes" key="type">
        <div data-vjs-type="{{type}}" class="vjs-chatbot-palette-item">{{label}}</div>
    </r-each>
`

export function attachPalette(surface:Surface) {
    new Palette(surface, {
        source:document.querySelector<HTMLDivElement>('.vjs-chatbot-palette')!,
        contentTemplate:paletteTemplate,
        data:{nodeTypes},
        dataGenerator: (el: BrowserElement) => {
            const type = el.getAttribute("data-vjs-type")
            const base: any = { type }
            if (type === ACTION_MESSAGE) {
                Object.assign(base, { message: "Send a message" })
            } else if (type === ACTION_INPUT) {
                Object.assign(base, { message: "Grab some input", prompt: "please enter input" })
            } else if (type === ACTION_CHOICE) {
                Object.assign(base, {
                    message: "Please choose:",
                    choices: [
                        { id: "1", label: "Choice 1" },
                        { id: "2", label: "Choice 2" },
                    ]
                })
            } else if (type === ACTION_TEST) {
                Object.assign(base, {
                    message: "Test",
                    choices: [
                        { id: "1", label: "Result 1" },
                        { id: "2", label: "Result 2" },
                    ]
                })
            }
            return base
        }
    })
}
