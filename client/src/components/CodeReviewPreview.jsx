
const issues = [
  {
    severity: 'Critical',
    title: 'SQL Injection Risk',
    description: 'Potential unsafe SQL query construction detected.',
    color: 'text-red-400',
    background: 'bg-red-500/10',
  },
  {
    severity: 'Warning',
    title: 'Unused Variable',
    description: 'Variable "userName" is declared but never used.',
    color: 'text-yellow-400',
    background: 'bg-yellow-500/10',
  },
  {
    severity: 'Info',
    title: 'Code Quality',
    description: 'Consider extracting this logic into a separate method.',
    color: 'text-blue-400',
    background: 'bg-blue-500/10',
  },
]

function CodeReviewPreview() {
  return (
    <section className="bg-slate-900 px-6 py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Product Preview
          </p>

          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            See Code Issues Before They Become Problems
          </h2>

          <p className="mx-auto max-w-2xl text-gray-400">
            Get clear insights into your code with static analysis
            and AI-powered recommendations.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-700 bg-slate-950 shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
            <div>
              <h3 className="font-semibold text-white">
                Code Review Report
              </h3>
              <p className="text-xs text-gray-500">
                Example Java analysis
              </p>
            </div>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              Analysis Complete
            </span>
          </div>

          <div className="grid md:grid-cols-2">

            {/* Code Editor Preview */}
            <div className="border-b border-gray-800 p-6 md:border-b-0 md:border-r">
              <p className="mb-4 text-sm font-semibold text-gray-300">
                Main.java
              </p>

              <div className="overflow-x-auto rounded-lg bg-slate-900 p-5 font-mono text-sm leading-8">
                <p className="text-gray-500">// Sample Java code</p>
                <p>
                  <span className="text-purple-400">public class</span>{' '}
                  <span className="text-yellow-300">Main</span> {'{'}
                </p>
                <p className="pl-4">
                  <span className="text-purple-400">public static void</span>{' '}
                  <span className="text-blue-300">main</span>() {'{'}
                </p>
                <p className="pl-8 text-gray-300">
                  String userName = "Developer";
                </p>
                <p className="pl-8">
                  <span className="text-red-400">
                    String query = "SELECT * FROM users WHERE id = " + userId;
                  </span>
                </p>
                <p className="pl-4">{'}'}</p>
                <p>{'}'}</p>
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Illustrative code preview only.
              </p>
            </div>

            {/* Issues Panel */}
            <div className="p-6">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-300">
                  Detected Issues
                </p>

                <span className="text-sm font-bold text-white">
                  3 Findings
                </span>
              </div>

              <div className="space-y-4">
                {issues.map((issue) => (
                  <div
                    key={issue.title}
                    className="rounded-lg border border-gray-800 p-4"
                  >
                    <span
                      className={`mb-2 inline-block rounded px-2 py-1 text-xs font-semibold ${issue.color} ${issue.background}`}
                    >
                      {issue.severity}
                    </span>

                    <h4 className="mb-1 text-sm font-semibold text-white">
                      {issue.title}
                    </h4>

                    <p className="text-xs leading-6 text-gray-400">
                      {issue.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* AI Recommendation */}
          <div className="border-t border-gray-800 bg-blue-500/5 p-6">
            <p className="mb-2 text-sm font-semibold text-blue-400">
              AI Recommendation
            </p>

            <p className="text-sm leading-7 text-gray-300">
              Use parameterized queries or prepared statements instead
              of concatenating user input into SQL queries. This helps
              prevent SQL injection vulnerabilities.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default CodeReviewPreview
