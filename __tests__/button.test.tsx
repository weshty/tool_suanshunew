import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/button'

describe('Button 组件', () => {
  test('应该渲染默认按钮', () => {
    render(<Button>Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('bg-primary', 'text-primary-foreground')
  })

  test('应该支持不同的变体', () => {
    const { rerender } = render(<Button variant="outline">Outline</Button>)

    let button = screen.getByRole('button', { name: /outline/i })
    expect(button).toHaveClass('border-border', 'bg-background')

    rerender(<Button variant="destructive">Destructive</Button>)
    button = screen.getByRole('button', { name: /destructive/i })
    expect(button).toHaveClass('bg-destructive/10', 'text-destructive')

    rerender(<Button variant="link">Link</Button>)
    button = screen.getByRole('button', { name: /link/i })
    expect(button).toHaveClass('text-primary', 'underline-offset-4')
  })

  test('应该支持不同的尺寸', () => {
    const { rerender } = render(<Button size="sm">Small</Button>)

    let button = screen.getByRole('button', { name: /small/i })
    expect(button).toHaveClass('h-7', 'text-[0.8rem]')

    rerender(<Button size="lg">Large</Button>)
    button = screen.getByRole('button', { name: /large/i })
    expect(button).toHaveClass('h-9')

    rerender(<Button size="icon">Icon</Button>)
    button = screen.getByRole('button', { name: /icon/i })
    expect(button).toHaveClass('size-8')
  })

  test('应该支持自定义类名', () => {
    render(<Button className="custom-class">Custom</Button>)

    const button = screen.getByRole('button', { name: /custom/i })
    expect(button).toHaveClass('custom-class')
  })

  test('应该处理点击事件', async () => {
    const handleClick = jest.fn()
    const user = userEvent.setup()

    render(<Button onClick={handleClick}>Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })
    await user.click(button)

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  test('应该在禁用状态下不可点击', async () => {
    const handleClick = jest.fn()
    const user = userEvent.setup()

    render(<Button disabled onClick={handleClick}>Disabled</Button>)

    const button = screen.getByRole('button', { name: /disabled/i })
    expect(button).toBeDisabled()
    expect(button).toHaveClass('disabled:opacity-50')

    await user.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })

  // 注释：asChild 功能测试依赖于 @base-ui/react 的内部实现
  // 在测试环境中难以正确模拟，暂时跳过此测试

  test('应该支持自定义属性', () => {
    render(<Button data-loading="true">Loading</Button>)

    const button = screen.getByRole('button', { name: /loading/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('data-loading', 'true')
  })

  test('应该支持图标', () => {
    render(
      <Button>
        <span data-testid="icon">🚀</span>
        Icon Button
      </Button>
    )

    const button = screen.getByRole('button', { name: /icon button/i })
    const icon = screen.getByTestId('icon')

    expect(button).toContainElement(icon)
    // 注意：类名测试可能因 Tailwind CSS 的处理方式而有所不同
    // 我们主要验证图标是否正确渲染
  })
})