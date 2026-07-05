"use client"

import { useMemo, useRef, useState } from "react"
import { Calculator, Printer, RefreshCw, Eye, EyeOff } from "lucide-react"
import {
  type Difficulty,
  type Operation,
  DIFFICULTY_LABEL,
  OP_LABEL,
  OP_SYMBOL,
  generateProblems,
  type Problem,
} from "@/lib/generate"
import { FloatingShapes } from "@/components/floating-shapes"
import { Worksheet } from "@/components/worksheet"
import { Button } from "@/components/ui/button"

const DIFFICULTIES: Difficulty[] = [10, 100, 1000, 10000]
const OPERATIONS: Operation[] = ["add", "sub", "mul", "div"]
const PAGE_OPTIONS = [1, 2, 4, 8, 10]
const COLUMNS = 4
const PROBLEMS_PER_PAGE = 100

export function ArithmeticGenerator() {
  const [difficulty, setDifficulty] = useState<Difficulty>(10)
  const [operations, setOperations] = useState<Operation[]>(["add", "sub"])
  const [pages, setPages] = useState(1)
  const [showAnswers, setShowAnswers] = useState(false)
  const [problems, setProblems] = useState<Problem[] | null>(null)
  const [seed, setSeed] = useState(0)
  const sheetRef = useRef<HTMLDivElement>(null)

  function toggleOp(op: Operation) {
    setOperations((prev) =>
      prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op],
    )
  }

  function handleGenerate() {
    const ops = operations.length > 0 ? operations : (["add"] as Operation[])
    setProblems(
      generateProblems({ operations: ops, difficulty, count: pages * PROBLEMS_PER_PAGE }),
    )
    setSeed((s) => s + 1)
    requestAnimationFrame(() => {
      sheetRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  function handlePrint() {
    window.print()
  }

  const title = useMemo(() => {
    const opPart =
      operations.length === 0
        ? "加法"
        : operations.map((o) => OP_LABEL[o]).join("、")
    return `${DIFFICULTY_LABEL[difficulty]} ${opPart}练习`
  }, [operations, difficulty])

  return (
    <div className="relative min-h-screen">
      <FloatingShapes />

      {/* Header */}
      <header className="no-print px-6 pt-14 text-center">
        <div className="mx-auto inline-flex items-center gap-3">
          <span className="pulse-soft flex h-14 w-14 items-center justify-center rounded-2xl bg-warm-coral text-text-primary shadow-lg">
            <Calculator className="h-7 w-7" />
          </span>
        </div>
        <h1 className="reveal-up mt-6 font-serif text-5xl font-bold tracking-tight text-text-primary text-balance sm:text-6xl">
          算术题生成器
        </h1>
        <p className="reveal-up mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-text-secondary">
          为小学生快速生成加减乘除练习题，自由选择难度、题型和页数，每页 100 题，一键打印或导出 PDF。
        </p>
      </header>

      {/* Control panel */}
      <div className="no-print mx-auto mt-10 max-w-3xl px-6">
        <div className="reveal-up rounded-3xl border border-border bg-card/80 p-6 shadow-[0_20px_60px_-30px_rgba(62,39,35,0.4)] backdrop-blur-sm sm:p-8">
          {/* Difficulty */}
          <Field label="数值范围">
            <div className="flex flex-wrap gap-3">
              {DIFFICULTIES.map((d) => (
                <Chip key={d} active={difficulty === d} onClick={() => setDifficulty(d)}>
                  {DIFFICULTY_LABEL[d]}
                </Chip>
              ))}
            </div>
          </Field>

          {/* Operations */}
          <Field label="运算类型（可多选）">
            <div className="flex flex-wrap gap-3">
              {OPERATIONS.map((op) => (
                <Chip key={op} active={operations.includes(op)} onClick={() => toggleOp(op)}>
                  <span className="mr-1 font-mono text-base">{OP_SYMBOL[op]}</span>
                  {OP_LABEL[op]}
                </Chip>
              ))}
            </div>
          </Field>

          {/* Pages */}
          <Field label="生成页数（每页 4 列 × 25 题 = 100 题）">
            <div className="flex flex-wrap gap-3">
              {PAGE_OPTIONS.map((p) => (
                <Chip key={p} active={pages === p} onClick={() => setPages(p)}>
                  {p} 页
                </Chip>
              ))}
              <div className="flex items-center gap-2">
                <Chip active={!PAGE_OPTIONS.includes(pages)} onClick={() => {}}>
                  自定义
                </Chip>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={PAGE_OPTIONS.includes(pages) ? "" : pages}
                  onChange={(e) => {
                    const value = parseInt(e.target.value)
                    if (!isNaN(value) && value >= 1 && value <= 50) {
                      setPages(value)
                    }
                  }}
                  placeholder="输入页数"
                  className="w-20 rounded-full border border-border px-3 py-2.5 text-sm font-medium text-center focus:border-warm-coral focus:outline-none"
                />
              </div>
            </div>
          </Field>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              onClick={handleGenerate}
              className="h-12 rounded-full bg-warm-orange px-7 text-base font-semibold text-warm-cream hover:bg-warm-rose"
            >
              <RefreshCw className="mr-2 h-5 w-5" />
              {problems ? "重新生成" : "生成题目"}
            </Button>
            <Button
              onClick={() => setShowAnswers((s) => !s)}
              variant="outline"
              disabled={!problems}
              className="h-12 rounded-full border-warm-coral px-6 text-base font-medium text-text-secondary hover:bg-warm-peach disabled:opacity-50"
            >
              {showAnswers ? <EyeOff className="mr-2 h-5 w-5" /> : <Eye className="mr-2 h-5 w-5" />}
              {showAnswers ? "隐藏答案" : "显示答案"}
            </Button>
            <Button
              onClick={handlePrint}
              variant="outline"
              disabled={!problems}
              className="h-12 rounded-full border-warm-coral px-6 text-base font-medium text-text-secondary hover:bg-warm-peach disabled:opacity-50"
            >
              <Printer className="mr-2 h-5 w-5" />
              打印 / 导出 PDF
            </Button>
          </div>
          {problems && (
            <p className="mt-4 text-sm text-text-light">
              提示：点击「打印 / 导出 PDF」后，在打印窗口中选择「另存为 PDF」即可导出文件。
            </p>
          )}
        </div>
      </div>

      {/* Worksheet */}
      <div ref={sheetRef} className="mt-12 px-4 pb-20">
        {problems ? (
          <Worksheet
            key={seed}
            problems={problems}
            columns={COLUMNS}
            showAnswers={showAnswers}
            title={title}
          />
        ) : (
          <div className="no-print mx-auto max-w-md rounded-3xl border border-dashed border-warm-coral bg-card/60 p-10 text-center text-text-light">
            还没有题目，先在上方设置好选项，然后点击「生成题目」吧。
          </div>
        )}
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 last:mb-0">
      <h3 className="mb-3 font-serif text-base font-semibold text-text-primary">{label}</h3>
      {children}
    </div>
  )
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
        active
          ? "border-warm-orange bg-warm-orange text-warm-cream shadow-md"
          : "border-border bg-secondary text-text-secondary hover:-translate-y-0.5 hover:border-warm-coral hover:bg-warm-peach"
      }`}
    >
      {children}
    </button>
  )
}
