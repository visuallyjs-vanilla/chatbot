import "@visuallyjs/browser-ui/css/visuallyjs.css"
import './chatbot.css'
import {
    createSurface
} from "@visuallyjs/browser-ui"

import { ChatbotInspector } from "./inspector";
import renderOptions from "./render-options";
import modelOptions from "./model-options";
import {attachPalette} from "./palette.ts";

// create a surface
const surface = createSurface(document.querySelector<HTMLDivElement>('.vjs-chatbot-canvas')!, renderOptions,
    modelOptions)

// attach inspector
new ChatbotInspector(surface, document.querySelector<HTMLDivElement>('.vjs-chatbot-inspector')!)

// attach a drag/drop palette
attachPalette(surface)

// load data
surface.model.load({ url: "/dataset.json" })
