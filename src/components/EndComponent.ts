import { domElement } from '../dom'
export default function EndComponent({ ctx }) {
  const { obj, model } = ctx
  return domElement(
    'div',
    {
      className: 'vjs-chatbot-end',
      'data-vjs-target': 'true',
    },
    domElement('div', {
      className: 'vjs-delete',
      onClick: () => model.removeNode(obj),
    }),
  )
}
