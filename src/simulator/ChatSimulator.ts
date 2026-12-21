import { domElement, panel, connected } from '../dom'
import { getSurface } from '../diagram'
import {
  ACTION_AI,
  ACTION_CHOICE,
  ACTION_INPUT,
  ACTION_MESSAGE,
  ACTION_TEST,
  END,
  START,
} from '../constants.js'
import { findStartNode, getNextNodeFromNode, getNextNodeFromPort, suggestAiChoice } from './engine.js'
import './simulator.css'
export default function ChatSimulator() {
  let open = false
  function setOpen(next) {
    const value = typeof next === 'function' ? next(open) : next
    if (!Object.is(open, value)) {
      open = value
      redraw()
    }
  }
  let graph = null
  function setGraph(next) {
    const value = typeof next === 'function' ? next(graph) : next
    if (!Object.is(graph, value)) {
      graph = value
      redraw()
    }
  }
  let currentNode = null
  function setCurrentNode(next) {
    const value = typeof next === 'function' ? next(currentNode) : next
    if (!Object.is(currentNode, value)) {
      currentNode = value
      redraw()
    }
  }
  let messages = []
  function setMessages(next) {
    const value = typeof next === 'function' ? next(messages) : next
    if (!Object.is(messages, value)) {
      messages = value
      redraw()
    }
  }
  let inputValue = ''
  function setInputValue(next) {
    const value = typeof next === 'function' ? next(inputValue) : next
    if (!Object.is(inputValue, value)) {
      inputValue = value
      redraw()
    }
  }
  let lastUserInput = ''
  function setLastUserInput(next) {
    const value = typeof next === 'function' ? next(lastUserInput) : next
    if (!Object.is(lastUserInput, value)) {
      lastUserInput = value
      redraw()
    }
  }
  let ended = false
  function setEnded(next) {
    const value = typeof next === 'function' ? next(ended) : next
    if (!Object.is(ended, value)) {
      ended = value
      redraw()
    }
  }
  let error = null
  function setError(next) {
    const value = typeof next === 'function' ? next(error) : next
    if (!Object.is(error, value)) {
      error = value
      redraw()
    }
  }
  const logRef = {
    current: null,
  }
  let started = false
  const { host, refresh: redraw, show } = panel('ChatSimulator', draw)
  function draw() {
    if (!started)
      connected(host, () => {
        if (logRef.current) {
          logRef.current.scrollTop = logRef.current.scrollHeight
        }
      })
    started = true
    function highlightNode(nodeId) {
      if (!getSurface()?.model || !nodeId) return
      const vertex = getSurface()?.model.getNode(nodeId)
      if (vertex) {
        getSurface()?.model.setSelection(vertex)
      }
    }
    function advanceFrom(activeGraph, startFromNode, existingMessages, latestInput) {
      const nextMessages = [...existingMessages]
      let cursor = startFromNode
      const visited = new Set()
      while (cursor && !visited.has(cursor.id)) {
        visited.add(cursor.id)
        if (cursor.type === START) {
          const next = getNextNodeFromNode(activeGraph, cursor.id)
          if (!next) {
            setCurrentNode(cursor)
            highlightNode(cursor.id)
            setMessages(nextMessages)
            setEnded(true)
            return
          }
          cursor = next
          continue
        }
        if (cursor.type === ACTION_MESSAGE) {
          nextMessages.push({
            role: 'bot',
            text: cursor.message || cursor.label || '(empty message)',
          })
          const next = getNextNodeFromNode(activeGraph, cursor.id)
          if (!next) {
            setCurrentNode(cursor)
            highlightNode(cursor.id)
            setMessages(nextMessages)
            setEnded(true)
            return
          }
          cursor = next
          continue
        }
        if (cursor.type === ACTION_INPUT) {
          const promptText = cursor.message || cursor.prompt || cursor.label || 'Enter a response:'
          nextMessages.push({
            role: 'bot',
            text: promptText,
          })
          setCurrentNode(cursor)
          highlightNode(cursor.id)
          setMessages(nextMessages)
          setEnded(false)
          return
        }
        if (cursor.type === ACTION_CHOICE || cursor.type === ACTION_TEST) {
          if (cursor.message) {
            nextMessages.push({
              role: 'bot',
              text: cursor.message,
            })
          }
          setCurrentNode(cursor)
          highlightNode(cursor.id)
          setMessages(nextMessages)
          setEnded(false)
          return
        }
        if (cursor.type === ACTION_AI) {
          const suggested = suggestAiChoice(cursor.choices || [], latestInput)
          nextMessages.push({
            role: 'system',
            text: `${cursor.label || 'AI Agent'} (${cursor.model || 'llm'})${suggested ? ` — suggested branch: ${suggested.label}` : ''}`,
          })
          setCurrentNode(cursor)
          highlightNode(cursor.id)
          setMessages(nextMessages)
          setEnded(false)
          return
        }
        if (cursor.type === END) {
          setCurrentNode(cursor)
          highlightNode(cursor.id)
          setMessages(nextMessages)
          setEnded(true)
          return
        }
        break
      }
      setMessages(nextMessages)
      setEnded(true)
    }
    function startSimulation() {
      const exported = getSurface()?.model?.exportData()
      if (!exported) {
        setError('Flow is not loaded yet.')
        return
      }
      const startNode = findStartNode(exported)
      if (!startNode) {
        setError('Add a Start node to test this chatbot flow.')
        setGraph(exported)
        setMessages([])
        setCurrentNode(null)
        setEnded(true)
        return
      }
      setError(null)
      setGraph(exported)
      setInputValue('')
      setLastUserInput('')
      setEnded(false)
      advanceFrom(exported, startNode, [], '')
    }
    function handleToggle() {
      if (!open) {
        setOpen(true)
        startSimulation()
      } else {
        setOpen(false)
      }
    }
    function handleInputSubmit(e) {
      e.preventDefault()
      const trimmed = inputValue.trim()
      if (!trimmed || !graph || !currentNode) return
      const updatedMessages = [
        ...messages,
        {
          role: 'user',
          text: trimmed,
        },
      ]
      setInputValue('')
      setLastUserInput(trimmed)
      const next = getNextNodeFromNode(graph, currentNode.id)
      if (!next) {
        setMessages(updatedMessages)
        setEnded(true)
        return
      }
      advanceFrom(graph, next, updatedMessages, trimmed)
    }
    function handleBranchSelect(choice) {
      if (!graph || !currentNode) return
      const isAi = currentNode.type === ACTION_AI
      const updatedMessages = [
        ...messages,
        {
          role: isAi ? 'system' : 'user',
          text: isAi ? `Routed → ${choice.label}` : choice.label,
        },
      ]
      const next = getNextNodeFromPort(graph, currentNode.id, choice.id)
      if (!next) {
        setMessages([
          ...updatedMessages,
          {
            role: 'system',
            text: `No connection from "${choice.label}".`,
          },
        ])
        setEnded(true)
        return
      }
      advanceFrom(graph, next, updatedMessages, lastUserInput)
    }
    const choices = currentNode?.choices || []
    const suggestedChoice = currentNode?.type === ACTION_AI ? suggestAiChoice(choices, lastUserInput) : null
    return [
      domElement(
        'button',
        {
          type: 'button',
          className: `vjs-chat-sim-trigger ${open ? 'vjs-chat-sim-trigger-active' : ''}`,
          onClick: handleToggle,
          title: 'Test this chatbot flow interactively',
        },
        open ? 'Close Test Chat' : 'Test Chat',
      ),
      open &&
        domElement(
          'div',
          {
            className: 'vjs-chat-sim-drawer',
            onWheel: (e) => e.stopPropagation(),
          },
          domElement(
            'div',
            {
              className: 'vjs-chat-sim-header',
            },
            domElement(
              'span',
              {
                className: 'vjs-chat-sim-title',
              },
              'Test Chat',
            ),
            domElement(
              'div',
              {
                className: 'vjs-chat-sim-header-actions',
              },
              domElement(
                'button',
                {
                  type: 'button',
                  className: 'vjs-chat-sim-btn',
                  onClick: startSimulation,
                },
                'Restart',
              ),
              domElement(
                'button',
                {
                  type: 'button',
                  className: 'vjs-chat-sim-close',
                  onClick: () => setOpen(false),
                  'aria-label': 'Close test chat',
                },
                '\xD7',
              ),
            ),
          ),
          domElement(
            'div',
            {
              className: 'vjs-chat-sim-log',
              ref: logRef,
            },
            error &&
              domElement(
                'div',
                {
                  className: 'vjs-chat-sim-error',
                },
                error,
              ),
            messages.map((m, idx) =>
              domElement(
                'div',
                {
                  key: idx,
                  className: `vjs-chat-sim-msg vjs-chat-sim-msg-${m.role}`,
                },
                m.text,
              ),
            ),
            ended &&
              !error &&
              domElement(
                'div',
                {
                  className: 'vjs-chat-sim-ended',
                },
                'Conversation ended',
              ),
          ),
          !ended &&
            currentNode?.type === ACTION_INPUT &&
            domElement(
              'form',
              {
                className: 'vjs-chat-sim-input-row',
                onSubmit: handleInputSubmit,
              },
              domElement('input', {
                type: 'text',
                value: inputValue,
                onChange: (e) => setInputValue(e.target.value),
                placeholder: currentNode.prompt || 'Type a reply...',
                autoFocus: true,
              }),
              domElement(
                'button',
                {
                  type: 'submit',
                },
                'Send',
              ),
            ),
          !ended &&
            (currentNode?.type === ACTION_CHOICE ||
              currentNode?.type === ACTION_TEST ||
              currentNode?.type === ACTION_AI) &&
            domElement(
              'div',
              {
                className: 'vjs-chat-sim-choices',
              },
              choices.map((c) => {
                const isSuggested = suggestedChoice && suggestedChoice.id === c.id
                return domElement(
                  'button',
                  {
                    key: c.id,
                    type: 'button',
                    className: `vjs-chat-sim-choice-btn ${isSuggested ? 'vjs-chat-sim-choice-suggested' : ''}`,
                    onClick: () => handleBranchSelect(c),
                  },
                  c.label || 'Option',
                )
              }),
            ),
        ),
    ]
  }
  return show()
}
