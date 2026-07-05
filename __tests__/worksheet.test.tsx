import { render, screen } from '@testing-library/react'
import { Worksheet } from '@/components/worksheet'
import { type Problem } from '@/lib/generate'

describe('Worksheet 组件', () => {
  const mockProblems: Problem[] = [
    { a: 5, b: 3, op: 'add', answer: 8 },
    { a: 10, b: 4, op: 'sub', answer: 6 },
    { a: 6, b: 7, op: 'mul', answer: 42 },
    { a: 20, b: 5, op: 'div', answer: 4 },
  ]

  test('应该渲染工作表标题', () => {
    render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={false}
        title="测试标题"
      />
    )

    expect(screen.getByText('测试标题')).toBeInTheDocument()
  })

  test('应该显示题目总数和页数信息', () => {
    render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={false}
        title="测试标题"
      />
    )

    expect(screen.getByText('共 4 题 · 第 1 / 1 页')).toBeInTheDocument()
  })

  test('应该显示填写区域', () => {
    render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={false}
        title="测试标题"
      />
    )

    expect(screen.getByText('姓名：__________')).toBeInTheDocument()
    expect(screen.getByText('用时：______')).toBeInTheDocument()
    expect(screen.getByText('得分：______')).toBeInTheDocument()
  })

  test('应该按列顺序排列题目', () => {
    render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={false}
        title="测试标题"
      />
    )

    // 在 2 列布局中，题目应该按列排列：
    // 第1列: 1, 3
    // 第2列: 2, 4
    const problemElements = screen.getAllByText(/=\s*$/)
    expect(problemElements).toHaveLength(4)

    // 检查第一个题目（第1列第1行）
    expect(screen.getByText('1.')).toBeInTheDocument()
    expect(screen.getByText('5 + 3 =')).toBeInTheDocument()
  })

  test('应该显示答案当 showAnswers 为 true', () => {
    render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={true}
        title="测试标题"
      />
    )

    // 检查答案是否显示
    expect(screen.getByText('8')).toBeInTheDocument() // 5 + 3 = 8
    expect(screen.getByText('6')).toBeInTheDocument() // 10 - 4 = 6
  })

  test('不应该显示答案当 showAnswers 为 false', () => {
    render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={false}
        title="测试标题"
      />
    )

    // 答案不应该显示
    expect(screen.queryByText('8')).not.toBeInTheDocument()
    expect(screen.queryByText('6')).not.toBeInTheDocument()
  })

  test('应该处理多页情况', () => {
    const manyProblems: Problem[] = Array.from({ length: 200 }, (_, i) => ({
      a: i + 1,
      b: (i % 10) + 1,
      op: 'add' as const,
      answer: i + 1 + (i % 10) + 1,
    }))

    render(
      <Worksheet
        problems={manyProblems}
        columns={4}
        showAnswers={false}
        title="多页测试"
      />
    )

    // 应该有两个工作表部分
    const worksheets = screen.getAllByText(/多页测试/)
    expect(worksheets).toHaveLength(2)

    // 检查第一页的标题
    expect(screen.getByText('共 200 题 · 第 1 / 2 页')).toBeInTheDocument()
    expect(screen.getByText('共 200 题 · 第 2 / 2 页')).toBeInTheDocument()
  })

  test('应该有正确的 CSS 类名', () => {
    const { container } = render(
      <Worksheet
        problems={mockProblems}
        columns={2}
        showAnswers={false}
        title="测试标题"
      />
    )

    const worksheet = container.querySelector('.print-sheet')
    expect(worksheet).toBeInTheDocument()
    expect(worksheet).toHaveClass('w-[210mm]', 'rounded-3xl', 'border', 'bg-card')
  })

  test('应该处理空题目数组', () => {
    const { container } = render(
      <Worksheet
        problems={[]}
        columns={2}
        showAnswers={false}
        title="空测试"
      />
    )

    // 空题目数组时不应该渲染任何工作表
    const worksheet = container.querySelector('.print-sheet')
    expect(worksheet).toBeNull()
  })

  test('应该使用正确的网格布局', () => {
    const { container } = render(
      <Worksheet
        problems={mockProblems}
        columns={3}
        showAnswers={false}
        title="网格测试"
      />
    )

    const grid = container.querySelector('.grid')
    expect(grid).toBeInTheDocument()
    expect(grid).toHaveClass('gap-x-6', 'gap-y-2')
  })
})