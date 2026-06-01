import {
    BackgroundPlugin,
    type BrowserElement, BrowserUIModel,
    ControlsPlugin, EVENT_TAP,
    GeneratedGridBackground,
    LassoPlugin, MiniviewPlugin,
    Node, type SurfaceOptions,
    type UIObjectInfo, uuid, Group
} from "@visuallyjs/browser-ui";

import viewOptions from "./view-options.ts";

/**
 * Render options control the basic behaviour and appearance of the UI. There are a lot of render options available,
 * and we'd encourage you to read the docs for a full overview, but we've included a few here to give you some
 * food for thought.
 */
const renderOptions:SurfaceOptions = {

    // Plugins to use in the canvas.
    plugins:[
        // For plugins that do not need any config, you can just supply their type id.
        LassoPlugin.type,
        {
            // for plugins that require some config, provide type+options.
            // Here we're adding a grid background, using its default setup.
            type:BackgroundPlugin.type,
            options:{
                type:GeneratedGridBackground.type
            }
        },
        {
            type:ControlsPlugin.type,
            options:{
                container:document.querySelector<BrowserElement>(".vjs-chatbot-controls")!
            }
        },
        {
            type:MiniviewPlugin.type,
            options:{
                container:document.querySelector<BrowserElement>(".vjs-chatbot-miniview")!,
                typeFunction:(v:Node|Group) => v.type
            }
        }
    ],
    activeFiltering:true,
    zoomToFit:true,
    consumeRightClick:false,
    view:viewOptions,
    modelEvents:[
        {
            event:EVENT_TAP,
            selector:".vjs-delete",
            // @ts-ignore
            callback:(event: Event, eventTarget: BrowserElement,
                            modelObject: UIObjectInfo<Node, BrowserElement>,
                            model:BrowserUIModel)=> {
                model.removeNode(modelObject.obj)
            }
        },
        {
            event:EVENT_TAP,
            selector:".vjs-choice-delete",
            // @ts-ignore
            callback:(cb:ModelEventCallbackPayload)=> {
                cb.model.removePort(cb.objectInfo.obj)
            }
        },
        {
            event:EVENT_TAP,
            selector:".vjs-choice-add",
            // @ts-ignore
            callback:(cb:ModelEventCallbackPayload) => {
                cb.model.setSelection(cb.model.addPort(cb.objectInfo.obj, { id:uuid(), label:"Choice"}))
            }
        },
        {
            event:EVENT_TAP,
            selector:".jtk-test-add",
            // @ts-ignore
            callback:(cb:ModelEventCallbackPayload) => {
                cb.model.setSelection(cb.model.addPort(cb.objectInfo.obj, { id:uuid(), label:"Test"}))
            }
        },
    ]
}

export default renderOptions
