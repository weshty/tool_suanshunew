import { formatProblem, type Problem } from "@/lib/generate"

interface WorksheetProps {
  problems: Problem[]
  columns: number
  showAnswers: boolean
  title: string
}

const PER_PAGE_ROWS = 25 // 4 columns × 25 rows = 100 problems per A4 page

export function Worksheet({ problems, columns, showAnswers, title }: WorksheetProps) {
  const perPage = PER_PAGE_ROWS * columns
  const pages: Problem[][] = []
  for (let i = 0; i < problems.length; i += perPage) {
    pages.push(problems.slice(i, i + perPage))
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {pages.map((pageProblems, pageIndex) => (
        <section
          key={pageIndex}
          className="print-sheet w-[210mm] max-w-full rounded-3xl border border-border bg-card px-[12mm] py-[8mm] shadow-[0_20px_60px_-20px_rgba(62,39,35,0.25)]"
          style={{ minHeight: "290mm" }}
        >
          <header className="mb-4 flex items-end justify-between border-b-2 border-dashed border-warm-coral pb-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-text-primary text-balance">{title}</h2>
              <p className="mt-1 text-xs text-text-light">
                共 {problems.length} 题 · 第 {pageIndex + 1} / {pages.length} 页
              </p>
            </div>
            <div className="flex gap-4 text-xs text-text-secondary">
              <span>姓名：__________</span>
              <span>用时：______</span>
              <span>得分：______</span>
            </div>
          </header>

          <div
            className="grid gap-x-6 gap-y-2"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: PER_PAGE_ROWS }, (_, rowIndex) => (
              Array.from({ length: columns }, (_, colIndex) => {
                // 计算在页面内的题目索引（按列排列）
                const pageProblemIndex = colIndex * PER_PAGE_ROWS + rowIndex;
                const problem = pageProblems[pageProblemIndex];

                if (!problem) return null;

                // 计算当前页的序号（每页都从1开始）
                const number = pageProblemIndex + 1;

                return (
                  <li key={pageProblemIndex} className="flex items-baseline gap-1.5 whitespace-nowrap text-text-primary leading-[1.77]">
                    <span className="w-6 shrink-0 text-right text-sm text-text-light">{number}.</span>
                    <span className="shrink-0 font-mono text-[17px] tabular-nums tracking-tight">
                      {formatProblem(problem)}
                    </span>
                    {showAnswers ? (
                      <span className="shrink-0 font-mono text-[17px] font-bold text-warm-orange tabular-nums">
                        {problem.answer}
                      </span>
                    ) : null}
                  </li>
                );
              })
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
