import { Component } from 'react'

/**
 * ErrorBoundary — Fault-Tolerant Section & Route Crash Containment
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    if (this.props.onReset) this.props.onReset()
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="mx-auto my-8 max-w-lg rounded-[24px] border border-[#f5c7be] bg-[#fdf2f0]/60 p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fdf2f0] text-xl text-[#a65f42]">
            <i className="fa-solid fa-triangle-exclamation" />
          </div>

          <h3 className="mt-4 text-base font-bold uppercase tracking-[0.1em] text-[#1c1713]">
            {this.props.title || 'Something went wrong'}
          </h3>

          <p className="mt-2 text-xs text-[#8a807a] leading-relaxed">
            {this.props.message ||
              'An unexpected error occurred while loading this section. You can try refreshing.'}
          </p>

          <button
            type="button"
            onClick={this.handleReset}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer"
          >
            <i className="fa-solid fa-rotate-right text-[10px]" />
            Try Again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
