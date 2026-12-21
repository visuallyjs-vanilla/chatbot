import { domElement } from '../dom'
export default function AiAgentComponent({ ctx }) {
  const { obj, model } = ctx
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
      className: 'vjs-chatbot-ai',
      'data-vjs-target': 'true',
    },
    domElement('div', {
      className: 'vjs-delete',
      onClick: deleteNode,
    }),
    domElement(
      'div',
      {
        className: 'vjs-chatbot-ai-header',
      },
      domElement(
        'span',
        {
          className: 'vjs-chatbot-ai-icon',
        },
        '\u2728',
      ),
      domElement(
        'span',
        {
          className: 'vjs-chatbot-ai-title',
        },
        obj.data.label || 'AI Prompt / Agent',
      ),
    ),
    domElement(
      'div',
      {
        className: 'vjs-chatbot-ai-body',
      },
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
        ),
      ),
    ),
  )
}
