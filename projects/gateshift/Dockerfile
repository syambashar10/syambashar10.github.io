FROM node:22-alpine
WORKDIR /service
COPY api.mjs engine.mjs model.mjs ui.mjs index.html ./
ENV HOST=0.0.0.0
USER node
EXPOSE 8080
CMD ["node","api.mjs"]
