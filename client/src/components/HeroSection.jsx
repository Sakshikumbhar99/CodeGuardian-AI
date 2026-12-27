
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="bg-slate-950 px-6 py-24 text-center">
      <div className="mx-auto max-w-4xl">

        <span className="mb-6 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
          AI-Powered Code Review Platform
        </span>

        <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          Write Better Code.
          <br />
          <span className="text-blue-500">
            Build With Confidence.
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-gray-400">
          Analyze your Java code, identify bugs, detect security risks,
          and improve code quality with intelligent AI-powered reviews.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/register"
            className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Start Reviewing Code
          </Link>

          <Link
            to="/login"
            className="rounded-lg border border-gray-700 px-8 py-3 font-semibold text-gray-300 transition hover:border-gray-500 hover:text-white"
          >
            Sign In
          </Link>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Built for developers who care about code quality.
        </p>

      </div>
    </section>
  )
}

export default HeroSection
