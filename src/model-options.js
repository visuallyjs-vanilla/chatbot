import { CHOICES, END, START } from "./constants.js";
import { isPort } from "@visuallyjs/browser-ui";

function resolveNode(vertex) {
    return isPort(vertex) ? vertex.getParent() : vertex
}

function validateConnection(src, target) {
    if (src === target) {
        return false
    }

    const srcNode = resolveNode(src)
    const targetNode = resolveNode(target)

    // Disallow connecting a port back to its own parent or self-loops on a node
    if (srcNode === targetNode) {
        return false
    }

    // Start cannot receive incoming edges; End cannot emit outgoing edges
    if (targetNode?.data?.type === START || srcNode?.data?.type === END) {
        return false
    }

    return true
}

/**
 * Model options allow you to control VisuallyJs at the model level
 */
const modelOptions = {
    // the name of the property in each node's data that is the key for the data for the ports for that node.
    portDataProperty: CHOICES,
    beforeConnect: validateConnection
}

export default modelOptions
