import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ArithmeticGenerator } from '@/components/arithmetic-generator'

// Mock the Worksheet component to simplify testing
jest.mock('@/components/worksheet', () => ({
  Worksheet: ({ problems, showAnswers, title }: any) => (
    <div data-testid="worksheet">
      <div data-testid="worksheet-title">{title}</div>
      <div data-testid="problems-count">{problems?.length || 0}</div>
      <div data-testid="show-answers">{showAnswers ? 'true' : 'false'}</div>
    </div>
  ),
}))

// Mock the FloatingShapes component
jest.mock('@/components/floating-shapes', () => ({
  FloatingShapes: () => <div data-testid="floating-shapes" />,
}))

// Mock scrollIntoView
Element.prototype.scrollIntoView = jest.fn()

describe('ArithmeticGenerator 组件', () => {
  beforeEach(() => {
    render(<ArithmeticGenerator />)
  })

  test('应该渲染标题和描述', () => {
    expect(screen.getByRole('heading', { name: /算术题生成器/i })).toBeInTheDocument()
    expect(screen.getByText(/为小学生快速生成加减乘除练习题/i)).toBeInTheDocument()
  })

  test('应该显示所有难度选项', () => {
    const difficultyOptions = ['10 以内', '100 以内', '1000 以内', '10000 以内']

    difficultyOptions.forEach(option => {
      expect(screen.getByRole('button', { name: option })).toBeInTheDocument()
    })
  })

  test('应该显示所有运算类型选项', () => {
    const operationOptions = ['+', '−', '×', '÷']

    operationOptions.forEach(symbol => {
      expect(screen.getByText(symbol)).toBeInTheDocument()
    })
  })

  test('应该显示预设页数选项', () => {
    const pageOptions = ['1 页', '2 页', '4 页', '8 页', '10 页']

    pageOptions.forEach(option => {
      expect(screen.getByRole('button', { name: option })).toBeInTheDocument()
    })
  })

  test('应该显示自定义页数输入框', () => {
    expect(screen.getByRole('button', { name: '自定义' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('输入页数')).toBeInTheDocument()
  })

  test('应该默认选择加法和减法', () => {
    const addButton = screen.getByRole('button', { name: /\+ 加法/ })
    const subButton = screen.getByRole('button', { name: /− 减法/ })

    expect(addButton).toHaveClass('border-warm-orange', 'bg-warm-orange')
    expect(subButton).toHaveClass('border-warm-orange', 'bg-warm-orange')
  })

  test('应该能够切换运算类型', async () => {
    const user = userEvent.setup()
    const mulButton = screen.getByRole('button', { name: /× 乘法/ })

    await user.click(mulButton)
    expect(mulButton).toHaveClass('border-warm-orange', 'bg-warm-orange')
  })

  test('应该能够选择难度', async () => {
    const user = userEvent.setup()
    const difficulty100 = screen.getByRole('button', { name: '100 以内' })

    await user.click(difficulty100)
    expect(difficulty100).toHaveClass('border-warm-orange', 'bg-warm-orange')
  })

  test('应该能够选择页数', async () => {
    const user = userEvent.setup()
    const page2Button = screen.getByRole('button', { name: '2 页' })

    await user.click(page2Button)
    expect(page2Button).toHaveClass('border-warm-orange', 'bg-warm-orange')
  })

  test('应该能够输入自定义页数', async () => {
    const user = userEvent.setup()
    const customButton = screen.getByRole('button', { name: '自定义' })
    const input = screen.getByPlaceholderText('输入页数') as HTMLInputElement

    await user.click(customButton)
    await user.clear(input)
    await user.type(input, '15')

    expect(input.value).toBe('15')
  })

  test('生成题目按钮应该初始显示"生成题目"', () => {
    expect(screen.getByRole('button', { name: '生成题目' })).toBeInTheDocument()
  })

  test('点击生成题目后应该显示工作表', async () => {
    const user = userEvent.setup()
    const generateButton = screen.getByRole('button', { name: '生成题目' })

    await user.click(generateButton)

    // 检查是否生成了题目
    const worksheet = screen.getByTestId('worksheet')
    expect(worksheet).toBeInTheDocument()

    // 检查题目数量（默认1页=100题）
    const problemsCount = screen.getByTestId('problems-count')
    expect(problemsCount).toHaveTextContent('100')
  })

  test('重新生成后按钮文本应该变为"重新生成"', async () => {
    const user = userEvent.setup()
    const generateButton = screen.getByRole('button', { name: '生成题目' })

    await user.click(generateButton)

    expect(screen.getByRole('button', { name: '重新生成' })).toBeInTheDocument()
  })

  test('显示/隐藏答案按钮应该正常工作', async () => {
    const user = userEvent.setup()
    const generateButton = screen.getByRole('button', { name: '生成题目' })

    // 先生成题目
    await user.click(generateButton)

    const showAnswersButton = screen.getByRole('button', { name: '显示答案' })
    const showAnswersIndicator = screen.getByTestId('show-answers')

    // 初始状态应该不显示答案
    expect(showAnswersIndicator).toHaveTextContent('false')

    // 点击显示答案
    await user.click(showAnswersButton)
    expect(showAnswersIndicator).toHaveTextContent('true')
    expect(screen.getByRole('button', { name: '隐藏答案' })).toBeInTheDocument()

    // 再次点击隐藏答案
    await user.click(screen.getByRole('button', { name: '隐藏答案' }))
    expect(showAnswersIndicator).toHaveTextContent('false')
    expect(screen.getByRole('button', { name: '显示答案' })).toBeInTheDocument()
  })

  test('打印按钮应该在生成题目后启用', async () => {
    const user = userEvent.setup()
    const generateButton = screen.getByRole('button', { name: '生成题目' })
    const printButton = screen.getByRole('button', { name: /打印/i })

    // 初始状态应该禁用
    expect(printButton).toBeDisabled()

    // 生成题目后应该启用
    await user.click(generateButton)
    expect(printButton).toBeEnabled()
  })

  test('自定义页数输入应该能够输入值', async () => {
    const user = userEvent.setup()
    const customButton = screen.getByRole('button', { name: '自定义' })
    const input = screen.getByPlaceholderText('输入页数') as HTMLInputElement

    await user.click(customButton)

    // 测试有效值
    await user.clear(input)
    await user.type(input, '25')
    expect(input.value).toBe('25')

    // 测试边界值
    await user.clear(input)
    await user.type(input, '1')
    expect(input.value).toBe('1')

    await user.clear(input)
    await user.type(input, '50')
    expect(input.value).toBe('50')
  })

  test('应该显示提示信息', async () => {
    const user = userEvent.setup()
    const generateButton = screen.getByRole('button', { name: '生成题目' })

    await user.click(generateButton)

    expect(screen.getByText(/点击「打印 \/ 导出 PDF」后，在打印窗口中选择「另存为 PDF」即可导出文件/)).toBeInTheDocument()
  })

  test('没有题目时应该显示提示信息', () => {
    expect(screen.getByText(/还没有题目，先在上方设置好选项，然后点击「生成题目」吧/)).toBeInTheDocument()
  })
})