import { domElement } from '../dom'
export default function StartComponent({ ctx }) {
  const { obj, model } = ctx
  return domElement(
    'div',
    {
      className: 'vjs-chatbot-start',
    },
    domElement('div', {
      className: 'vjs-delete',
      onClick: () => model.removeNode(obj),
    }),
    domElement('div', {
      className: 'vjs-chatbot-connect',
      'data-vjs-source': 'true',
    }),
  )
}
