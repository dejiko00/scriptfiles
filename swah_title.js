#!/bin/env node

process.stdin.once('data', (data) => {
  const tree = JSON.parse(data.toString())
  const focusedNode = getNodes(tree)
  //const focusedNodeIndex = nodes.findIndex(i => i.focused)
  //process.stdout.write(nodes[focusedNodeIndex].id.toString())
  process.stdout.write(JSON.stringify(focusedNode))
})

const getNodes = (node) => {
  if (node.focused) return node
  for (child of node.nodes) {
    const res = getNodes(child)
    if (!!res) return res
  }
  return null
}
