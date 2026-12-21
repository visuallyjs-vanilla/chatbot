import { vertexTemplate } from './diagram'
import { PlainArrowOverlay, EVENT_TAP, AnchorLocations } from '@visuallyjs/browser-ui'
import StartComponent from './components/StartComponent.ts'
import EndComponent from './components/EndComponent.ts'
import MessageComponent from './components/MessageComponent.ts'
import InputComponent from './components/InputComponent.ts'
import ChoiceComponent from './components/ChoiceComponent.ts'
import TestComponent from './components/TestComponent.ts'
import AiAgentComponent from './components/AiAgentComponent.ts'
import {
  ACTION_AI,
  ACTION_CHOICE,
  ACTION_INPUT,
  ACTION_MESSAGE,
  ACTION_TEST,
  END,
  SELECTABLE,
  START,
} from './constants.js'
/**
 * View options map node/group types to the DOM used to render them and to various aspects of the given vertex type's
 * behaviour. They also allow you to map edge types to edge appearance and behaviour, although for simple config
 * you can use the `edges` render option in place of an edge mapping a view (see code above).
 */
const viewOptions = {
  nodeTypes: {
    [SELECTABLE]: {
      events: {
        [EVENT_TAP]: (p) => {
          p.model.setSelection(p.obj)
        },
      },
    },
    [START]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-1', (ctx) =>
        StartComponent({
          ctx,
        }),
      ),
    },
    [END]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-2', (ctx) =>
        EndComponent({
          ctx,
        }),
      ),
    },
    [ACTION_MESSAGE]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-3', (ctx) =>
        MessageComponent({
          ctx,
        }),
      ),
    },
    [ACTION_INPUT]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-4', (ctx) =>
        InputComponent({
          ctx,
        }),
      ),
    },
    [ACTION_CHOICE]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-5', (ctx) =>
        ChoiceComponent({
          ctx,
        }),
      ),
    },
    [ACTION_TEST]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-6', (ctx) =>
        TestComponent({
          ctx,
        }),
      ),
    },
    [ACTION_AI]: {
      parent: SELECTABLE,
      template: vertexTemplate('app-viewoptions-7', (ctx) =>
        AiAgentComponent({
          ctx,
        }),
      ),
    },
  },
  portTypes: {
    choice: {
      anchor: [AnchorLocations.Left, AnchorLocations.Right],
      events: {
        [EVENT_TAP]: (p) => {
          p.model.setSelection(p.obj)
        },
      },
    },
  },
}
export const edgeTypes = {
  default: {
    deleteButton: 'hover',
    overlays: [
      {
        type: PlainArrowOverlay.type,
        options: {
          location: 1,
          width: 10,
          length: 10,
        },
      },
    ],
    label: '{{label}}',
    useHTMLLabel: true,
    events: {
      [EVENT_TAP]: (p) => {
        p.model.setSelection(p.obj)
      },
    },
  },
}
export default viewOptions
