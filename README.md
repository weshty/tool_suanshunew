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

本项目支持多种部署方式，选择最适合你的场景：

### 1. Vercel 部署（推荐）

最简单快捷的部署方式，适合大多数用户：

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录并部署
vercel --prod
```

优势：
- 自动 HTTPS
- 全球 CDN
- 自动部署（Git 集成）
- 免费额度充足

### 2. Nginx 部署

如果你有自己的服务器，可以使用 Nginx 进行部署。以下是详细步骤：

#### 2.1 系统要求

- Linux 服务器（Ubuntu 20.04+ 推荐）
- Node.js 18.0+
- Nginx
- 域名（可选，但推荐）

#### 2.2 服务器准备

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 PM2（进程管理器）
npm install -g pm2

# 安装 Nginx
sudo apt install -y nginx
```

#### 2.3 项目部署

1. **上传项目到服务器**

```bash
# 在服务器上创建项目目录
sudo mkdir -p /var/www/suanshu
cd /var/www/suanshu

# 克隆项目（或上传压缩包）
sudo git clone https://gitee.com/weshty/tool_suanshu.git .
# 或者：sudo unzip suanshu.zip
```

2. **安装依赖并构建**

```bash
# 安装依赖
npm ci --production

# 构建项目
npm run build
```

3. **配置 Nginx**

创建 Nginx 配置文件：

```bash
sudo nano /etc/nginx/sites-available/suanshu
```

粘贴以下配置（记得替换 `your-domain.com` 为你的实际域名）：

```nginx
user nginx;
worker_processes auto;
pid /run/nginx.pid;

events {
    worker_connections 1024;
    use epoll;
    multi_accept on;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # 日志格式
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log warn;

    # 基本设置
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;
    server_tokens off;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_buffers 16 8k;
    gzip_http_version 1.1;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/json
        application/javascript
        application/xml+rss
        application/atom+xml
        image/svg+xml;

    # 上游服务器配置（Node.js 应用）
    upstream suanshu_backend {
        server 127.0.0.1:3000;
        keepalive 64;
    }

    # HTTP 服务器配置（自动跳转到 HTTPS）
    server {
        listen 80;
        server_name your-domain.com www.your-domain.com;
        return 301 https://$server_name$request_uri;
    }

    # HTTPS 服务器配置
    server {
        listen 443 ssl http2;
        server_name your-domain.com www.your-domain.com;

        # SSL 证书配置（使用 Let's Encrypt 免费证书）
        ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
        ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

        # SSL 安全配置
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-RSA-AES128-GCM-SHA256:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES128-SHA256:ECDHE-RSA-AES256-SHA384;
        ssl_prefer_server_ciphers off;
        ssl_session_cache shared:SSL:10m;
        ssl_session_timeout 10m;

        # 安全头
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
        add_header X-Frame-Options DENY;
        add_header X-Content-Type-Options nosniff;
        add_header X-XSS-Protection "1; mode=block";
        add_header Referrer-Policy "strict-origin-when-cross-origin";

        # 静态文件缓存
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
            add_header Access-Control-Allow-Origin *;
        }

        # 主要应用代理
        location / {
            proxy_pass http://suanshu_backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;

            # 超时设置
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;
        }

        # 健康检查
        location /health {
            access_log off;
            return 200 "healthy\n";
            add_header Content-Type text/plain;
        }
    }
}
```

4. **启用站点**

```bash
# 创建符号链接
sudo ln -s /etc/nginx/sites-available/suanshu /etc/nginx/sites-enabled/

# 测试 Nginx 配置
sudo nginx -t

# 重新加载 Nginx
sudo systemctl reload nginx
```

5. **配置 SSL 证书（可选但推荐）**

使用 Let's Encrypt 获取免费 SSL 证书：

```bash
# 安装 Certbot
sudo apt install -y certbot python3-certbot-nginx

# 获取并安装证书
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 自动续期
sudo crontab -e
```

添加以下内容以自动续期：
```
0 12 * * * /usr/bin/certbot renew --quiet
```

6. **启动应用**

创建 PM2 配置文件：

```bash
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [{
    name: 'suanshu-generator',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/suanshu',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production'
    },
    error_file: '/var/log/suanshu/err.log',
    out_file: '/var/log/suanshu/out.log',
    log_file: '/var/log/suanshu/combined.log',
    time: true
  }]
}
```

启动应用：
```bash
# 创建日志目录
sudo mkdir -p /var/log/suanshu

# 启动应用
pm2 start ecosystem.config.js

# 保存 PM2 进程列表
pm2 save

# 设置开机自启
pm2 startup
```

#### 2.4 维护命令

```bash
# 查看应用状态
pm2 status

# 查看日志
pm2 logs suanshu-generator

# 重启应用
pm2 restart suanshu-generator

# 更新应用
cd /var/www/suanshu
git pull
npm ci --production
npm run build
pm2 reload suanshu-generator
```

### 3. Docker 部署

如果你更喜欢容器化部署，可以创建 Dockerfile：

```dockerfile
# 使用官方 Node.js 镜像
FROM node:18-alpine AS base

# 安装依赖只在需要时
FROM base AS deps
# 检查 Alpine Linux 的一些限制
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 安装依赖基于首选包管理器
COPY package.json package-lock.json* ./
RUN npm ci

# 重建源代码仅在需要时
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js 收集关于一般页面的完全静态信息
RUN npm run build

# 生产镜像，复制所有文件并运行 Next.js
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# 为 next start 自动利用输出跟踪以减少内存使用
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

CMD ["node", "server.js"]
```

构建和运行：
```bash
# 构建镜像
docker build -t suanshu-generator .

# 运行容器
docker run -d -p 3000:3000 --name suanshu suanshu-generator
```

### 4. 静态部署

如果你的应用完全静态（没有需要服务端渲染的功能），可以导出静态文件：

```bash
# 安装 next export
npm install -g next-export

# 导出静态文件
next-export
```

然后将 `out` 目录中的文件部署到任何静态文件服务器。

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