import { FILES } from './data'
import { FileTree } from './components/FileTree'

export default function App() {
  return (
    <main className="page">
      <h1>Project files</h1>
      <p className="subtitle">A file explorer that is not finished yet.</p>

      <div className="explorer">
        {/* TODO 2 — the search field belongs here. */}

        <div className="scroller">
          <FileTree nodes={FILES} />
        </div>

        <div className="statusbar">
          <span>Nothing selected</span>
          <span />
        </div>
      </div>

      <section className="todo">
        <h2>Your tasks</h2>
        <ol>
          <li>
            Expand and collapse folders. Files are leaves. One item is selected at a time.
          </li>
          <li>
            A search field that filters by name, keeps the ancestors of a match visible, and
            highlights the matched part of the name.
          </li>
          <li>
            Keyboard support: a single tab stop for the whole tree, arrow keys to move and to
            open/close, <code>Home</code> / <code>End</code>, <code>Enter</code> to select.
          </li>
          <li>
            Screen reader support: correct tree roles, <code>aria-expanded</code>,{' '}
            <code>aria-selected</code>, and an announcement of how many results a search returned.
          </li>
        </ol>
      </section>
    </main>
  )
}
