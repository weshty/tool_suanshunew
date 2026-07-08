# 多阶段构建，优化镜像大小
FROM registry.cn-hangzhou.aliyuncs.com/acs/node:20-alpine AS base
# 安装一些 Alpine Linux 需要的依赖
RUN apk add --no-cache libc6-compat

# 配置 npm 使用国内镜像源
RUN npm config set registry https://registry.npmmirror.com \
    && npm config set disturl https://npmmirror.com/dist \
    && npm config set sass_binary_site https://npmmirror.com/mirrors/node-sass \
    && npm config set phantomjs_cdnurl https://npmmirror.com/mirrors/phantomjs \
    && npm config set electron_mirror https://npmmirror.com/mirrors/electron/ \
    && npm config set puppeteer_download_host https://npmmirror.com/mirrors

WORKDIR /app

# 安装依赖阶段
FROM base AS deps
# 复制 package.json 和 package-lock.json
COPY package*.json ./
RUN npm ci --only=production

# 构建阶段
FROM base AS builder
# 复制依赖
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# 构建应用
RUN npm run build

# 生产阶段
FROM base AS runner
WORKDIR /app

# 设置环境变量
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# 创建非 root 用户
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# 复制构建产物
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# 创建日志目录
RUN mkdir -p /var/log/suanshu && chown nextjs:nodejs /var/log/suanshu

# 暴露端口
EXPOSE 3000

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/health || exit 1

# 切换到非 root 用户
USER nextjs

# 启动应用
CMD ["node", "server.js"]