import { Component, type ReactNode } from 'react'
import { btn } from './ui'

/** Shown if a page fails to load, for example when the connection drops. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section role="alert" className="wrap py-28">
        <h1 className="text-4xl">This page didn’t load</h1>
        <p className="mt-3 text-lg text-soft">Check your connection, then try again.</p>
        <button type="button" className={`${btn.solid} mt-7`} onClick={() => location.reload()}>Try again</button>
      </section>
    )
  }
}
