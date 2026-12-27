
import { Link } from 'react-router-dom'

function CTASection() {
  return (
    <section className="bg-slate-900 px-6 py-20">
      <div className="mx-auto max-w-5xl rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 px-8 py-16 text-center">

        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
          Get Started Today
        </p>

        <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
          Ready to Write Better Code?
        </h2>

        <p className="mx-auto mb-8 max-w-2xl leading-7 text-gray-400">
          Improve your Java code quality, identify potential issues,
          and get intelligent recommendations with CodeGuardian AI.
        </p>

        <Link
          to="/register"
          className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Create Your Free Account
        </Link>

      </div>
    </section>
  )
}

export default CTASection
