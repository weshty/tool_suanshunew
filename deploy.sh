#!/bin/bash

# 算术题生成器 Docker 部署脚本
# 使用方法: ./deploy.sh [dev|prod]

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

# 检查 Docker 是否安装
check_docker() {
    if ! command -v docker &> /dev/null; then
        log_error "Docker 未安装，请先安装 Docker"
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose 未安装，请先安装 Docker Compose"
        exit 1
    fi
}

# 配置 Docker 国内镜像源
configure_docker_mirror() {
    log_info "配置 Docker 国内镜像源..."

    # 创建或更新 Docker daemon.json
    sudo mkdir -p /etc/docker

    # 先备份原有配置
    if [ -f /etc/docker/daemon.json ]; then
        sudo cp /etc/docker/daemon.json /etc/docker/daemon.json.bak
        log_info "已备份原有配置文件"
    fi

    # 使用更稳定的镜像源配置
    cat << EOF | sudo tee /etc/docker/daemon.json > /dev/null
{
  "registry-mirrors": [
    "https://hub-mirror.c.163.com",
    "https://mirror.baidubce.com"
  ],
  "dns": ["8.8.8.8", "8.8.4.4", "114.114.114.114"],
  "insecure-registries": [],
  "debug": false,
  "experimental": false,
  "max-concurrent-downloads": 10,
  "max-concurrent-uploads": 5
}
EOF

    # 重启 Docker 服务
    log_info "重启 Docker 服务..."
    if command -v systemctl &> /dev/null; then
        sudo systemctl daemon-reload
        sudo systemctl restart docker
        sleep 3

        # 检查 Docker 是否正常运行
        if sudo systemctl is-active --quiet docker; then
            log_success "Docker 服务已重启"
        else
            log_error "Docker 服务重启失败"
            # 恢复备份
            if [ -f /etc/docker/daemon.json.bak ]; then
                sudo mv /etc/docker/daemon.json.bak /etc/docker/daemon.json
                sudo systemctl restart docker
                log_warn "已恢复原有配置"
            fi
        fi
    else
        log_warn "无法自动重启 Docker 服务，请手动重启"
        log_warn "sudo systemctl restart docker"
    fi

    log_success "Docker 国内镜像源配置完成"
}

# 创建必要的目录
create_directories() {
    log_info "创建必要的目录..."

    mkdir -p logs/nginx
    mkdir -p ssl
    mkdir -p redis_data
    mkdir -p postgres_data

    log_success "目录创建完成"
}

# 生成 SSL 证书（自签名）
generate_ssl() {
    log_info "生成自签名 SSL 证书..."

    # 创建 SSL 目录
    mkdir -p ssl

    # 生成私钥
    openssl genrsa -out ssl/key.pem 2048

    # 生成证书
    openssl req -new -x509 -key ssl/key.pem -out ssl/cert.pem -days 365 -subj "/C=CN/ST=State/L=City/O=Organization/CN=localhost"

    log_success "SSL 证书生成完成"
}

# 构建和启动服务
start_services() {
    local env=$1

    log_info "开始构建和启动服务 (环境: $env)..."

    # 如果是生产环境，使用 .env.production
    if [ "$env" = "prod" ]; then
        if [ -f .env.production ]; then
            cp .env.production .env
            log_info "使用 .env.production 配置"
        else
            log_warn ".env.production 文件不存在，使用默认配置"
        fi
    fi

    # 停止现有服务
    docker-compose down

    # 构建镜像
    log_info "构建 Docker 镜像..."
    docker-compose build --no-cache

    # 启动服务
    log_info "启动服务..."
    docker-compose up -d

    # 等待服务启动
    log_info "等待服务启动..."
    sleep 30

    # 检查服务状态
    check_services
}

# 检查服务状态
check_services() {
    log_info "检查服务状态..."

    # 检查应用服务
    if docker-compose ps -q app | grep -q "Up"; then
        log_success "应用服务运行正常"
    else
        log_error "应用服务启动失败"
        docker-compose logs app
        exit 1
    fi

    # 检查 Nginx 服务
    if docker-compose ps -q nginx | grep -q "Up"; then
        log_success "Nginx 服务运行正常"
    else
        log_error "Nginx 服务启动失败"
        docker-compose logs nginx
        exit 1
    fi

    # 检查 Redis 服务（如果启用）
    if docker-compose ps -q redis | grep -q "Up"; then
        log_success "Redis 服务运行正常"
    fi

    # 检查 PostgreSQL 服务（如果启用）
    if docker-compose ps -q postgres | grep -q "Up"; then
        log_success "PostgreSQL 服务运行正常"
    fi
}

# 显示访问信息
show_access_info() {
    log_success "部署完成！"
    echo
    echo "访问信息："
    echo "  应用地址: http://localhost"
    echo "  健康检查: http://localhost/health"
    echo "  Nginx 状态: http://localhost/nginx_status"
    echo
    echo "管理命令："
    echo "  查看日志: docker-compose logs -f"
    echo "  停止服务: docker-compose down"
    echo "  重启服务: docker-compose restart"
    echo "  更新服务: docker-compose pull && docker-compose up -d --force-recreate"
    echo
    echo "SSL 证书说明："
    echo "  当前使用的是自签名证书，浏览器会显示安全警告"
    echo "  生产环境请替换为正式的 SSL 证书"
    echo "  证书文件位置: ./ssl/"
    echo
}

# 主函数
main() {
    local env=${1:-dev}
    local skip_mirror=${2:-false}

    echo "=========================================="
    echo "  算术题生成器 Docker 部署脚本"
    echo "=========================================="
    echo

    log_info "开始部署 (环境: $env)..."

    # 检查依赖
    check_docker

    # 配置国内镜像源（除非跳过）
    if [ "$skip_mirror" = "true" ]; then
        log_warn "跳过 Docker 镜像源配置"
    else
        configure_docker_mirror
    fi

    # 创建目录
    create_directories

    # 生成 SSL 证书
    generate_ssl

    # 启动服务
    start_services $env

    # 显示访问信息
    show_access_info

    log_success "部署完成！"
}

# 解析命令行参数
case "$1" in
    "dev")
        main dev
        ;;
    "prod")
        main prod
        ;;
    "prod-no-mirror")
        main prod true
        ;;
    "stop")
        log_info "停止服务..."
        docker-compose down
        log_success "服务已停止"
        ;;
    "restart")
        log_info "重启服务..."
        docker-compose restart
        check_services
        ;;
    "logs")
        docker-compose logs -f
        ;;
    "status")
        check_services
        ;;
    "update")
        log_info "更新服务..."
        docker-compose pull
        docker-compose up -d --force-recreate
        check_services
        ;;
    *)
        echo "用法: $0 [dev|prod|prod-no-mirror|stop|restart|logs|status|update]"
        echo ""
        echo "命令说明："
        echo "  dev             - 开发环境部署"
        echo "  prod            - 生产环境部署"
        echo "  prod-no-mirror  - 生产环境部署（跳过镜像源配置）"
        echo "  stop            - 停止所有服务"
        echo "  restart         - 重启所有服务"
        echo "  logs            - 查看实时日志"
        echo "  status          - 检查服务状态"
        echo "  update          - 更新并重启服务"
        exit 1
        ;;
esac