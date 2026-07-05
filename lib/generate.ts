export type Operation = "add" | "sub" | "mul" | "div"
export type Difficulty = 10 | 100 | 1000 | 10000

export interface Problem {
  a: number
  b: number
  op: Operation
  answer: number
}

export const OP_SYMBOL: Record<Operation, string> = {
  add: "+",
  sub: "−",
  mul: "×",
  div: "÷",
}

export const OP_LABEL: Record<Operation, string> = {
  add: "加法",
  sub: "减法",
  mul: "乘法",
  div: "除法",
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  10: "10 以内",
  100: "100 以内",
  1000: "1000 以内",
  10000: "10000 以内",
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function makeProblem(op: Operation, max: number): Problem {
  switch (op) {
    case "add": {
      const a = randInt(1, max)
      const b = randInt(1, Math.max(1, max - a))
      return { a, b, op, answer: a + b }
    }
    case "sub": {
      const a = randInt(1, max)
      const b = randInt(0, a)
      return { a, b, op, answer: a - b }
    }
    case "mul": {
      // Keep factors reasonable relative to difficulty so the product stays within range.
      const cap = max <= 10 ? 9 : max <= 100 ? 12 : max <= 1000 ? 30 : 99
      const a = randInt(1, cap)
      const bMax = Math.max(1, Math.floor(max / Math.max(1, a)))
      const b = randInt(1, Math.min(cap, bMax))
      return { a, b, op, answer: a * b }
    }
    case "div": {
      // Build from a quotient and divisor to guarantee whole-number answers.
      const cap = max <= 10 ? 9 : max <= 100 ? 12 : max <= 1000 ? 30 : 99
      const b = randInt(1, cap)
      const quotient = randInt(1, Math.max(1, Math.floor(max / b)))
      const a = b * quotient
      return { a, b, op, answer: quotient }
    }
  }
}

export interface GenerateOptions {
  operations: Operation[]
  difficulty: Difficulty
  count: number
}

export function generateProblems({ operations, difficulty, count }: GenerateOptions): Problem[] {
  const ops = operations.length > 0 ? operations : (["add"] as Operation[])
  const problems: Problem[] = []
  for (let i = 0; i < count; i++) {
    const op = ops[i % ops.length]
    problems.push(makeProblem(op, difficulty))
  }
  // Shuffle so mixed operation sets are not perfectly interleaved.
  for (let i = problems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[problems[i], problems[j]] = [problems[j], problems[i]]
  }
  return problems
}

export function formatProblem(p: Problem): string {
  return `${p.a} ${OP_SYMBOL[p.op]} ${p.b} =`
}
