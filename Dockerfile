FROM node:24-slim
WORKDIR /app
RUN npm install --no-audit --no-fund @deepseek-ai/dsh@0.4.0-rc.2
COPY proxy.js start.sh ./
RUN chmod +x start.sh
ENV DSH_HOME=/app/.dsh
CMD ["./start.sh"]
