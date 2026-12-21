import { domElement } from './dom'
import { inspector } from './diagram'
import { isNode, isPort } from '@visuallyjs/browser-ui'
import { ACTION_TEST, ACTION_MESSAGE, ACTION_CHOICE, ACTION_INPUT, ACTION_AI, START, END } from './constants'
const CHOICE_PORT = 'choicePort'
const EDGE = 'edge'
export default function ChatbotInspector() {
  function getType(obj) {
    return obj == null ? '' : isNode(obj) ? obj.data.type : isPort(obj) ? CHOICE_PORT : EDGE
  }
  function isBaseAction(obj) {
    const t = getType(obj)
    return t === ACTION_MESSAGE || t === ACTION_CHOICE || t === ACTION_TEST
  }
  function baseActionTemplate() {
    return domElement(
      'div',
      {
        className: 'vjs-chatbot-inspector',
      },
      domElement('label', {}, 'Message'),
      domElement('textarea', {
        'vjs-att': 'message',
        rows: '3',
        placeholder: 'Enter message...',
        'vjs-focus': 'true',
      }),
    )
  }
  return inspector({}, (current) => {
    const currentType = getType(current)
    if (!current) {
      return domElement(
        'div',
        {
          className: 'vjs-chatbot-inspector vjs-chatbot-inspector-empty',
        },
        'Select a node, choice, or connection to edit its properties.',
      )
    }
    if (currentType === START || currentType === END) {
      return domElement(
        'div',
        {
          className: 'vjs-chatbot-inspector vjs-chatbot-inspector-empty',
        },
        currentType === START
          ? 'Start node — entry point of the flow.'
          : 'End node — terminates the conversation.',
      )
    }
    return [
      isBaseAction(current) && baseActionTemplate(),
      currentType === ACTION_INPUT &&
        domElement(
          'div',
          {
            className: 'vjs-chatbot-inspector',
          },
          domElement('label', {}, 'Message'),
          domElement('input', {
            type: 'text',
            'vjs-att': 'message',
            placeholder: 'message',
            'vjs-focus': 'true',
          }),
          domElement('label', {}, 'Prompt'),
          domElement('input', {
            type: 'text',
            'vjs-att': 'prompt',
            placeholder: 'prompt',
          }),
        ),
      currentType === ACTION_AI &&
        domElement(
          'div',
          {
            className: 'vjs-chatbot-inspector',
          },
          domElement('label', {}, 'Node Label'),
          domElement('input', {
            type: 'text',
            'vjs-att': 'label',
            placeholder: 'Analyze & Respond',
          }),
          domElement('label', {}, 'Model Selection'),
          domElement(
            'select',
            {
              'vjs-att': 'model',
            },
            domElement(
              'option',
              {
                value: 'gpt-4o',
              },
              'gpt-4o',
            ),
            domElement(
              'option',
              {
                value: 'gpt-4o-mini',
              },
              'gpt-4o-mini',
            ),
            domElement(
              'option',
              {
                value: 'claude-3-5-sonnet',
              },
              'claude-3-5-sonnet',
            ),
            domElement(
              'option',
              {
                value: 'custom-llm-api',
              },
              'custom-llm-api',
            ),
          ),
          domElement('label', {}, 'System Prompt'),
          domElement('textarea', {
            'vjs-att': 'systemPrompt',
            rows: '3',
          }),
          domElement('label', {}, 'User Prompt / Input Binding'),
          domElement('textarea', {
            'vjs-att': 'userPrompt',
            rows: '3',
          }),
          domElement(
            'div',
            {
              className: 'vjs-chatbot-temp-row',
            },
            domElement('label', {}, 'Temperature'),
            domElement(
              'span',
              {
                className: 'vjs-chatbot-temp-value',
              },
              current.data.temperature ?? 0.7,
            ),
          ),
          domElement('input', {
            type: 'range',
            'vjs-att': 'temperature',
            min: '0',
            max: '1',
            step: '0.1',
          }),
          domElement('label', {}, 'Max Tokens'),
          domElement('input', {
            type: 'number',
            'vjs-att': 'maxTokens',
          }),
          domElement('label', {}, 'Output Variable'),
          domElement('input', {
            type: 'text',
            'vjs-att': 'outputVariable',
          }),
        ),
      currentType === CHOICE_PORT &&
        domElement(
          'div',
          {
            className: 'vjs-chatbot-inspector',
          },
          domElement('label', {}, 'Label'),
          domElement('input', {
            type: 'text',
            'vjs-att': 'label',
            'vjs-focus': 'true',
            placeholder: 'enter label...',
          }),
        ),
      currentType === EDGE &&
        domElement(
          'div',
          {
            className: 'vjs-chatbot-inspector',
          },
          domElement('label', {}, 'Label'),
          domElement('input', {
            type: 'text',
            'vjs-att': 'label',
            'vjs-focus': 'true',
          }),
        ),
    ]
  })
}
