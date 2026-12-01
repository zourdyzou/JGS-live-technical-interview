import type { FileNode } from './types'

type RawNode = { name: string; children?: RawNode[] }

const RAW: RawNode[] = [
  {
    name: 'src',
    children: [
      {
        name: 'components',
        children: [
          { name: 'Button.tsx' },
          { name: 'Dialog.tsx' },
          { name: 'FileTree.tsx' },
          { name: 'SearchField.tsx' },
        ],
      },
      {
        name: 'hooks',
        children: [{ name: 'useDebounce.ts' }, { name: 'useRovingFocus.ts' }],
      },
      {
        name: 'lib',
        children: [{ name: 'highlight.ts' }, { name: 'tree-utils.ts' }],
      },
      { name: 'index.tsx' },
      { name: 'styles.css' },
    ],
  },
  {
    name: 'public',
    children: [{ name: 'favicon.ico' }, { name: 'logo.svg' }],
  },
  {
    name: 'tests',
    children: [{ name: 'a11y.test.ts' }, { name: 'file-tree.test.tsx' }],
  },
  { name: 'package.json' },
  { name: 'README.md' },
  { name: 'tsconfig.json' },
]

function withIds(nodes: RawNode[], prefix = ''): FileNode[] {
  return nodes.map((node) => {
    const id = prefix ? `${prefix}/${node.name}` : node.name
    return {
      id,
      name: node.name,
      ...(node.children ? { children: withIds(node.children, id) } : {}),
    }
  })
}

export const FILES: FileNode[] = withIds(RAW)
