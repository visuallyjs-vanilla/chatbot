import { domElement } from '../dom'
import { uuid } from '@visuallyjs/browser-ui'
export default function ChoiceComponent({ ctx }) {
  const { obj, model } = ctx
  function addChoice(e) {
    e.stopPropagation()
    const p = model.addPort(obj, {
      id: uuid(),
      label: 'Option',
    })
    setTimeout(() => model.setSelection(p))
  }
  function removeChoice(e, id) {
    e.stopPropagation()
    model.removePort(obj, id)
  }
  function inspectChoice(e, id) {
    e.stopPropagation()
    model.setSelection(obj.getPort(id))
  }
  function deleteNode(e) {
    e.stopPropagation()
    model.removeNode(obj)
  }
  return domElement(
    'div',
    {
      className: 'vjs-chatbot-choice',
      'data-vjs-target': 'true',
    },
    domElement('div', {
      className: 'vjs-delete',
      onClick: deleteNode,
    }),
    domElement(
      'span',
      {
        style: {
          padding: '0.5rem',
        },
      },
      obj.data.message,
    ),
    domElement('div', {
      className: 'vjs-choice-add',
      onClick: addChoice,
    }),
    (obj.data.choices || []).map((c) =>
      domElement(
        'div',
        {
          key: c.id,
          className: 'vjs-chatbot-choice-option',
          'data-vjs-source': 'true',
          'data-vjs-port-type': 'choice',
          'data-vjs-port': c.id,
          onClick: (e) => inspectChoice(e, c.id),
        },
        c.label,
        domElement('div', {
          className: 'vjs-choice-delete',
          onClick: (e) => removeChoice(e, c.id),
        }),
      ),
    ),
  )
}
