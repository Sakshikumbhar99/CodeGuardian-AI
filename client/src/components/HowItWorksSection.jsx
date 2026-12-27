
const steps = [
  {
    number: '01',
    title: 'Submit Your Code',
    description:
      'Create a project and submit your Java source code through the code editor.',
  },
  {
    number: '02',
    title: 'Analyze Your Code',
    description:
      'Our analysis engine checks your code for bugs, security risks, and quality issues.',
  },
  {
    number: '03',
    title: 'Get AI Insights',
    description:
      'AI explains detected issues and provides recommendations and suggested improvements.',
  },
  {
    number: '04',
    title: 'Improve Your Code',
    description:
      'Review the findings, apply improvements, and track your code quality over time.',
  },
]

function HowItWorksSection() {
  return (
    <section className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Workflow
          </p>

          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            How CodeGuardian AI Works
          </h2>

          <p className="mx-auto max-w-2xl text-gray-400">
            Four simple steps to understand and improve your code quality.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-gray-800 bg-slate-900 p-7"
            >
              <span className="mb-6 inline-block text-3xl font-bold text-blue-500">
                {step.number}
              </span>

              <h3 className="mb-3 text-lg font-semibold text-white">
                {step.title}
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default HowItWorksSection
