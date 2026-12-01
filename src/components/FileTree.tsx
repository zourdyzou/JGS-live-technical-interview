import type { FileNode } from '../types'

/**
 * Renders the whole tree, always.
 *
 * There is no state, no interaction and no ARIA here on purpose — that is the
 * exercise. Feel free to restructure this file completely, add components,
 * hooks or utilities, and to change the markup.
 *
 * TODO 1 — expand / collapse folders, and a single selected item.
 * TODO 2 — filter by name (see App.tsx for where the field goes).
 * TODO 3 — keyboard: one tab stop, arrow keys, Home / End, Enter.
 * TODO 4 — screen reader: tree / treeitem / group roles, aria-expanded,
 *          aria-selected, and announce the number of search results.
 */
export function FileTree({ nodes }: { nodes: FileNode[] }) {
  return (
    <ul className="plain-tree">
      {nodes.map((node) => (
        <li key={node.id}>
          <div className="row">
            <span className="twisty">{node.children ? '-' : ''}</span>
            <span className="name">{node.name}</span>
          </div>
          {node.children ? <FileTree nodes={node.children} /> : null}
        </li>
      ))}
    </ul>
  )
}
