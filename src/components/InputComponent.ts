import { domElement } from '../dom'
export default function InputComponent({ ctx }) {
  const { obj, model } = ctx
  function deleteNode(e) {
    e.stopPropagation()
    model.removeNode(obj)
  }
  return domElement(
    'div',
    {
      className: 'vjs-chatbot-input',
      'data-vjs-target': 'true',
    },
    domElement('div', {
      className: 'vjs-delete',
      onClick: deleteNode,
    }),
    obj.data.message,
    domElement('textarea', {
      rows: '4',
      cols: '10',
      placeholder: obj.data.prompt,
      readOnly: true,
      tabIndex: -1,
    }),
    domElement('div', {
      className: 'vjs-chatbot-connect',
      'data-vjs-source': 'true',
    }),
  )
}
