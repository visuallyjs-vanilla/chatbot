---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Chatbot in vanilla TypeScript

Visually design chatbot conversations with drag-and-drop messages, user input, multiple-choice responses, conditional branching, configurable variables and a built-in chat simulator for testing conversation flows.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

The surface model owns the conversation diagram. The simulator reads an export of that graph when a session starts. The transcript, pending reply and current node belong to that session. Restart after a diagram edit to test the latest graph.

[ChatSimulator](src/simulator/ChatSimulator.ts) keeps the current node, messages and pending input in a closure. Its setters request a redraw through `panel`. [engine.js](src/simulator/engine.js) handles traversal and suggestions without depending on the DOM.

## Project structure

- [main.ts](src/main.ts) starts the app in the page root.
- [App.ts](src/App.ts) composes the controls and views.
- [diagram.ts](src/diagram.ts) creates the surface in `canvas` and queues dependent tools with `whenReady`.
- [dom.ts](src/dom.ts) builds elements with `domElement` and attaches native event handlers.
- [simulator/ChatSimulator.ts](src/simulator/ChatSimulator.ts) — `ChatSimulator` keeps the transcript, current node and exported graph in separate state variables.

## Initialisation

[Vite](vite.config.ts) loads [main.ts](src/main.ts) through [index.html](index.html). The entry point imports the styles and uses `append` from [dom.ts](src/dom.ts) to mount `App` on the `root` element. The `canvas` helper queues a microtask and checks that its host is connected before mounting the surface. `createSurface` binds the model and rendering options to that element. The [sample data](public/dataset.json) is served at `/dataset.json`.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "id": "start",
  "type": "start",
  "left": 123.24698484256508,
  "top": 72.01883585957249,
  "label": "Start"
}
```

The start record anchors traversal. A message can advance along a node connection. A choice needs both the node id and the selected port id to find the next step.

## Rendering

The drawer uses the exported graph to find the next step. To highlight it, `highlightNode` resolves the id against the live model through `getSurface` and changes the model selection. Restart the session after editing connections to refresh the exported routes.

## User interactions

Open Test Chat and submit a refund request. `handleInputSubmit` passes the reply into `advanceFrom`. [engine.js](src/simulator/engine.js) uses `suggestAiChoice` to suggest Billing. Choosing a branch calls `handleBranchSelect`, which follows the matching port and advances the transcript.

## Custom functionality

[The engine](src/simulator/engine.js) evaluates suggestions locally. Restart clears the transcript and pending input while keeping the diagram.

## Extending the application

Adjust the Billing matching logic in `suggestAiChoice` in [engine.js](src/simulator/engine.js). Try the new phrase and a technical support request in separate sessions. Check the suggested branch and the next message after selecting it.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=vanilla) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=vanilla) for event handling.
