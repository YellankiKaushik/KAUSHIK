import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback: ReactNode; resetKey: string };
type State = { failed: boolean; resetKey: string };

// Keep the shell reachable when a route renderer throws; don't expose error details.
export default class RouteErrorBoundary extends Component<Props, State> {
  state: State = { failed: false, resetKey: this.props.resetKey };
  static getDerivedStateFromError(): Partial<State> { return { failed: true }; }
  static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
    return props.resetKey === state.resetKey ? null : { failed: false, resetKey: props.resetKey };
  }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
