import { domElement } from '../dom'
export default function MessageComponent({ ctx }) {
  const { obj, model } = ctx
  return domElement(
    'div',
    {
      className: 'vjs-chatbot-message',
      'data-vjs-target': 'true',
    },
    domElement('div', {
      className: 'vjs-delete',
      onClick: () => model.removeNode(obj),
    }),
    obj.data.message,
    domElement('div', {
      className: 'vjs-chatbot-connect',
      'data-vjs-source': 'true',
    }),
  )
}
