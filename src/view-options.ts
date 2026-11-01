import {PlainArrowOverlay, EVENT_TAP, AnchorLocations, type OverlayVisibility} from "@visuallyjs/browser-ui";
import { ACTION_AI, ACTION_CHOICE, ACTION_INPUT, ACTION_MESSAGE, ACTION_TEST, END, SELECTABLE, START } from "./constants.js";
import { nodeTemplates } from "./node-templates";

const viewOptions = {
    nodes: {
        [ACTION_AI]: {parent:SELECTABLE,template:nodeTemplates[ACTION_AI]},
        [SELECTABLE]: {
            events: {
                [EVENT_TAP]: (p: any) => {
                    p.model.setSelection(p.obj)
                }
            }
        },
        [START]: {
            parent: SELECTABLE,
            template: nodeTemplates[START]
        },
        [END]: {
            parent: SELECTABLE,
            template: nodeTemplates[END]
        },
        [ACTION_MESSAGE]: {
            parent: SELECTABLE,
            template: nodeTemplates[ACTION_MESSAGE]
        },
        [ACTION_INPUT]: {
            parent: SELECTABLE,
            template: nodeTemplates[ACTION_INPUT]
        },
        [ACTION_CHOICE]: {
            parent: SELECTABLE,
            template: nodeTemplates[ACTION_CHOICE]
        },
        [ACTION_TEST]: {
            parent: SELECTABLE,
            template: nodeTemplates[ACTION_TEST]
        }
    },
    edges: {
        default: {
            deleteButton: "hover" as OverlayVisibility,
            overlays: [
                {
                    type: PlainArrowOverlay.type,
                    options: {
                        location: 1,
                        width: 10,
                        length: 10
                    }
                }
            ],
            label: "{{label}}",
            useHTMLLabel: true,
            events: {
                [EVENT_TAP]: (p: any) => {
                    p.model.setSelection(p.obj)
                }
            }
        }
    },
    ports: {
        choice: {
            anchor: [AnchorLocations.Left, AnchorLocations.Right],
            events: {
                [EVENT_TAP]: (p: any) => {
                    p.model.setSelection(p.obj)
                }
            }
        }
    }
}

export default viewOptions
