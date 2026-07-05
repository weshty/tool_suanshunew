import { cn } from '@/lib/utils'

describe('工具函数', () => {
  describe('cn 函数', () => {
    test('应该正确合并类名', () => {
      const result = cn('class1', 'class2')
      expect(result).toBe('class1 class2')
    })

    test('应该处理条件类名', () => {
      const condition = true
      const result = cn('base-class', condition && 'conditional-class')
      expect(result).toBe('base-class conditional-class')
    })

    test('应该处理假值条件', () => {
      const condition = false
      const result = cn('base-class', condition && 'conditional-class')
      expect(result).toBe('base-class')
    })

    test('应该去重重复的类名', () => {
      const result = cn('px-2 py-1', 'px-2', 'py-2')
      expect(result).toBe('px-2 py-2')
    })

    test('应该处理 Tailwind 冲突类名', () => {
      const result = cn('text-sm text-red-500', 'text-lg')
      // tailwind-merge 会保留后出现的类名
      expect(result).toMatch(/text-lg/)
      expect(result).toMatch(/text-red-500/)
      expect(result).not.toMatch(/text-sm/)
    })

    test('应该处理空值和未定义值', () => {
      const result = cn('base-class', null, undefined, false, 'valid-class')
      expect(result).toBe('base-class valid-class')
    })

    test('应该处理对象形式的类名', () => {
      const result = cn('base-class', {
        'active': true,
        'disabled': false,
      })
      expect(result).toBe('base-class active')
    })

    test('应该处理数组形式的类名', () => {
      const result = cn('base-class', ['array-class-1', 'array-class-2'])
      expect(result).toBe('base-class array-class-1 array-class-2')
    })
  })
})