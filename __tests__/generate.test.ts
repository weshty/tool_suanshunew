import {
  generateProblems,
  formatProblem,
  type Operation,
  type Difficulty,
  OP_SYMBOL,
  OP_LABEL,
  DIFFICULTY_LABEL,
  type Problem,
} from '@/lib/generate'

describe('题目生成功能', () => {
  describe('常量定义', () => {
    test('运算符号常量应该正确', () => {
      expect(OP_SYMBOL.add).toBe('+')
      expect(OP_SYMBOL.sub).toBe('−')
      expect(OP_SYMBOL.mul).toBe('×')
      expect(OP_SYMBOL.div).toBe('÷')
    })

    test('运算标签常量应该正确', () => {
      expect(OP_LABEL.add).toBe('加法')
      expect(OP_LABEL.sub).toBe('减法')
      expect(OP_LABEL.mul).toBe('乘法')
      expect(OP_LABEL.div).toBe('除法')
    })

    test('难度标签常量应该正确', () => {
      expect(DIFFICULTY_LABEL[10]).toBe('10 以内')
      expect(DIFFICULTY_LABEL[100]).toBe('100 以内')
      expect(DIFFICULTY_LABEL[1000]).toBe('1000 以内')
      expect(DIFFICULTY_LABEL[10000]).toBe('10000 以内')
    })
  })


  describe('generateProblems 函数', () => {
    test('应该生成指定数量的题目', () => {
      const options = {
        operations: ['add', 'sub'] as Operation[],
        difficulty: 10 as Difficulty,
        count: 5,
      }

      const problems = generateProblems(options)

      expect(problems).toHaveLength(5)
      problems.forEach(problem => {
        expect(['add', 'sub']).toContain(problem.op)
        expect(problem.a).toBeGreaterThan(0)
        expect(problem.a).toBeLessThanOrEqual(10)
      })
    })

    test('空操作数组应该默认使用加法', () => {
      const options = {
        operations: [] as Operation[],
        difficulty: 100 as Difficulty,
        count: 3,
      }

      const problems = generateProblems(options)

      expect(problems).toHaveLength(3)
      problems.forEach(problem => {
        expect(problem.op).toBe('add')
      })
    })

    test('多种运算应该混合生成', () => {
      const options = {
        operations: ['add', 'sub', 'mul', 'div'] as Operation[],
        difficulty: 100 as Difficulty,
        count: 100,
      }

      const problems = generateProblems(options)

      expect(problems).toHaveLength(100)

      // 检查是否包含所有运算类型
      const ops = problems.map(p => p.op)
      expect(ops).toContain('add')
      expect(ops).toContain('sub')
      expect(ops).toContain('mul')
      expect(ops).toContain('div')

      // 检查是否被打乱（不是完全按顺序）
      const isShuffled = ops.some((op, index) =>
        index > 0 && op !== ops[index - 1]
      )
      expect(isShuffled).toBe(true)
    })
  })

  describe('formatProblem 函数', () => {
    test('应该正确格式化题目', () => {
      const problem: Problem = {
        a: 5,
        b: 3,
        op: 'add',
        answer: 8,
      }

      const formatted = formatProblem(problem)
      expect(formatted).toBe('5 + 3 =')
    })

    test('应该支持所有运算类型', () => {
      const problems: Problem[] = [
        { a: 5, b: 3, op: 'add', answer: 8 },
        { a: 10, b: 4, op: 'sub', answer: 6 },
        { a: 6, b: 7, op: 'mul', answer: 42 },
        { a: 20, b: 5, op: 'div', answer: 4 },
      ]

      expect(formatProblem(problems[0])).toBe('5 + 3 =')
      expect(formatProblem(problems[1])).toBe('10 − 4 =')
      expect(formatProblem(problems[2])).toBe('6 × 7 =')
      expect(formatProblem(problems[3])).toBe('20 ÷ 5 =')
    })
  })

  describe('边界条件测试', () => {
    test('最小难度（10以内）应该正确生成', () => {
      const problems = generateProblems({
        operations: ['add'],
        difficulty: 10,
        count: 10,
      })

      problems.forEach(problem => {
        expect(problem.a).toBeLessThanOrEqual(10)
        expect(problem.b).toBeLessThanOrEqual(10)
        // 注意：实际的加法生成逻辑可能允许结果超过 10
      })
    })

    test('最大难度（10000以内）应该正确生成', () => {
      const problems = generateProblems({
        operations: ['add'],
        difficulty: 10000,
        count: 10,
      })

      problems.forEach(problem => {
        expect(problem.a).toBeLessThanOrEqual(10000)
        expect(problem.b).toBeLessThanOrEqual(10000)
      })
    })

    test('生成0个题目应该返回空数组', () => {
      const problems = generateProblems({
        operations: ['add'],
        difficulty: 100,
        count: 0,
      })

      expect(problems).toHaveLength(0)
    })
  })
})