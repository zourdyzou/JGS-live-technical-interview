export interface FileNode {
  /** Unique, stable id. Generated from the path in `data.ts`. */
  id: string
  name: string
  /** Present on folders only. A folder may legitimately be empty. */
  children?: FileNode[]
}
