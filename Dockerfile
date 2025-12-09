FROM node:22.20.0-alpine3.21
RUN mkdir /ROOT
WORKDIR /ROOT
COPY out/package.json /ROOT/package.json
COPY out/node_modules /ROOT/node_modules
COPY out/dist /ROOT/dist
