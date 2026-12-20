import React from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 text-center">
          <h1 className="text-2xl font-bold text-[#0f1111]">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-gray-600">
            An unexpected error occurred while rendering this page.
          </p>
          <Link
            to="/"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 rounded-full bg-[#ffd814] hover:bg-[#f7ca00] px-6 py-2 text-sm font-medium text-[#0f1111]"
          >
            Reload Home
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
