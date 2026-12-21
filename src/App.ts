import { domElement } from './dom'
import { canvas, controls, miniview } from './diagram'
import renderOptions from './render-options'
import modelOptions from './model-options'
import Palette from './Palette.ts'
import Inspector from './Inspector.ts'
import { ChatSimulator } from './simulator'
function App({ url, hidePaletteAndInspector = undefined }) {
  return domElement(
    'div',
    {
      className: 'vjs-chatbot',
    },
    [
      domElement(
        'div',
        {
          className: 'vjs-chatbot-canvas',
        },
        canvas(
          {
            options: renderOptions,
            modelOptions,
            url,
          },
          controls({}),
          miniview({
            typeFunction: (v) => v.type,
          }),
        ),
        ChatSimulator(),
      ),
      hidePaletteAndInspector !== true &&
        domElement(
          'div',
          {
            className: 'vjs-chatbot-rhs',
          },
          Palette(),
          Inspector(),
        ),
    ],
  )
}
export default App
