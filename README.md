# 算术题生成器

一个为小学生设计的算术练习题生成器，支持快速生成加减乘除练习题，并可一键打印或导出 PDF。

## 功能特点

- 🎯 **多种运算类型**：支持加法、减法、乘法、除法，可多选组合
- 🔢 **灵活的难度设置**：提供 4 个数值范围级别
  - 10 以内（适合一年级）
  - 100 以内（适合二年级）
  - 1000 以内（适合三年级）
  - 10000 以内（适合四年级及以上）
- 📄 **自定义页数**：支持生成 1、2、4、8、10 页或自定义页数（最多 50 页）
- 📊 **优化的布局**：每页 100 题（4 列 × 25 行），按列顺序排列
- 👁️ **答案控制**：可随时显示或隐藏答案
- 🖨️ **打印优化**：专为 A4 纸张优化的打印样式，确保完美输出
- 🎨 **友好界面**：温暖的设计风格，操作简单直观

## 技术栈

- **前端框架**：Next.js 16.2.6
- **UI 组件**：React 19.2.4 + Tailwind CSS
- **开发语言**：TypeScript
- **图标库**：Lucide React

## 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 pnpm 包管理器

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://gitee.com/weshty/tool_suanshu.git
   cd tool_suanshu
   ```

2. **安装依赖**
   ```bash
   # 使用 npm
   npm install
   
   # 或使用 pnpm（推荐）
   pnpm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   # 或
   pnpm dev
   ```

4. **访问应用**
   
   打开浏览器访问：http://localhost:3000

### 构建生产版本

```bash
# 构建项目
npm run build

# 启动生产服务器
npm start
```

## 部署指南

本项目支持Docker部署方式：


### Docker 部署

如果你更喜欢容器化部署，可以创建 Dockerfile：

构建和运行：
```bash
# 构建镜像
docker build -t suanshu-generator .

# 运行容器
docker run -d -p 3000:3000 --name suanshu suanshu-generator
```

## 环境变量配置

创建 `.env.production` 文件来配置生产环境变量：

```bash
# 应用配置
NEXT_PUBLIC_APP_NAME=算术题生成器
NEXT_PUBLIC_APP_URL=https://your-domain.com

# 分析配置（可选）
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_vercel_analytics_id

# 其他自定义配置
NEXT_PUBLIC_MAX_PAGES=50
NEXT_PUBLIC_DEFAULT_DIFFICULTY=100
```

## 监控和维护

### 1. 应用监控

- **PM2 监控**：`pm2 monit`
- **日志查看**：`pm2 logs`
- **性能监控**：集成 New Relic 或 DataDog

### 2. 定期维护

- **依赖更新**：`npm outdated` 和 `npm update`
- **系统更新**：`sudo apt update && sudo apt upgrade`
- **备份**：定期备份数据库和重要文件

### 3. 故障排查

常见问题及解决方案：

1. **应用无法启动**
   ```bash
   # 检查端口占用
   sudo netstat -tulpn | grep :3000
   
   # 查看错误日志
   pm2 logs suanshu-generator
   ```

2. **Nginx 配置错误**
   ```bash
   # 测试配置
   sudo nginx -t
   
   # 查看错误日志
   sudo tail -f /var/log/nginx/error.log
   ```

3. **SSL 证书问题**
   ```bash
   # 检查证书状态
   sudo certbot certificates
   
   # 强制更新证书
   sudo certbot renew --force-renewal
   ```

## 性能优化建议

1. **启用缓存**：Nginx 配置中已启用静态文件缓存
2. **使用 CDN**：将静态资源托管到 CDN
3. **压缩资源**：已启用 Brotli/Gzip 压缩
4. **优化图片**：使用 WebP 格式
5. **启用 HTTP/2**：Nginx 配置中已启用

## 安全建议

1. **保持系统更新**：定期运行系统更新
2. **使用防火墙**：配置 UFW 或云平台的安全组
3. **定期备份**：重要文件和数据库
4. **监控访问日志**：及时发现异常访问
5. **使用 HTTPS**：所有生产环境都必须使用 HTTPS

---

选择最适合你的部署方式，如果需要进一步的帮助，请随时提问！

## 使用说明

1. **选择难度**：点击数值范围按钮，选择适合的难度级别
2. **选择运算类型**：可多选运算类型（加、减、乘、除）
3. **设置页数**：
   - 快速选择：点击 1、2、4、8、10 页按钮
   - 自定义：点击"自定义"后输入具体页数（1-50页）
4. **生成题目**：点击"生成题目"按钮
5. **查看答案**：点击"显示答案"查看所有题目的答案
6. **打印或导出 PDF**：
   - 点击"打印 / 导出 PDF"按钮
   - 在打印对话框中选择"另存为 PDF"
   - 调整打印边距（建议使用默认设置）

## 打印设置建议

为了获得最佳的打印效果，建议使用以下设置：

- **纸张尺寸**：A4
- **方向**：纵向
- **边距**：使用默认设置（上下 5mm，左右 10mm）
- **缩放**：100%（不要缩放）

## 项目结构

```
├── app/                    # Next.js 应用目录
│   ├── globals.css        # 全局样式文件
│   ├── layout.tsx         # 根布局组件
│   └── page.tsx           # 首页
├── components/            # 组件目录
│   ├── ui/               # UI 基础组件
│   ├── arithmetic-generator.tsx  # 算术题生成器主组件
│   ├── floating-shapes.tsx       # 背景装饰组件
│   └── worksheet.tsx            # 工作表组件
├── lib/                  # 工具库
│   ├── generate.ts       # 题目生成逻辑
│   └── utils.ts         # 通用工具函数
└── ...                  # 其他配置文件
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

---

**提示**：本项目专为教育用途设计，帮助小学生练习基础算术运算。