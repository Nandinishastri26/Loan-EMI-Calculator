import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Unhandled UI error:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto mt-24 max-w-md rounded-2xl border border-line bg-surface p-8 text-center">
        <h1 className="font-display text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-muted">The calculator hit an unexpected error. Reload to start fresh; your inputs are kept in the page link.</p>
        <button type="button" onClick={() => location.reload()} className="mt-6 rounded-lg bg-accent px-4 py-2 font-medium text-accent-ink">
          Reload
        </button>
      </div>
    );
  }
}
