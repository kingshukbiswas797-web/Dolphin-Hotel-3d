/**
 * tests/helpers/ssr-loader.mjs
 * Vite SSR component loader and React DOM server renderer singleton.
 * Provides on-demand JSX compilation and headless component rendering in Node.js.
 */

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';

let viteServer = null;

/**
 * Initializes the shared Vite development server for SSR module compilation.
 */
export async function getViteServer() {
  if (!viteServer) {
    const { createServer } = await import('vite');
    viteServer = await createServer({
      server: {
        middlewareMode: true
      },
      appType: 'custom'
    });
  }
  return viteServer;
}

/**
 * Loads a JSX/ESM component from the project root using Vite's SSR loader.
 * @param {string} path - Relative path from project root (e.g., '/src/components/Logo.jsx')
 */
export async function loadComponent(path) {
  const server = await getViteServer();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const mod = await server.ssrLoadModule(normalizedPath);
  return mod.default || mod;
}

/**
 * Loads the SSR instance of siteConfig so that mutations directly affect SSR-rendered components.
 */
export async function loadSiteConfig() {
  const server = await getViteServer();
  const mod = await server.ssrLoadModule('/src/config/siteConfig.js');
  return mod.siteConfig;
}

/**
 * Renders a React element tree to a deterministic static HTML string.
 * @param {React.ReactElement} element
 * @returns {string} Static HTML markup
 */
export function renderToMarkup(element) {
  return renderToStaticMarkup(element);
}

/**
 * Renders a component with optional props.
 * @param {React.ComponentType} Component
 * @param {object} props
 * @returns {string} Static HTML markup
 */
export function renderComponent(Component, props = {}) {
  return renderToStaticMarkup(React.createElement(Component, props));
}

/**
 * Renders a component wrapped inside a MemoryRouter for navigation-dependent components.
 * @param {React.ComponentType} Component
 * @param {object} props
 * @param {string[]} initialEntries - Initial route history stack
 * @returns {string} Static HTML markup
 */
export function renderInRouter(Component, props = {}, initialEntries = ['/']) {
  return renderToStaticMarkup(
    React.createElement(
      MemoryRouter,
      { initialEntries },
      React.createElement(Component, props)
    )
  );
}

/**
 * Gracefully shuts down the Vite development server.
 */
export async function closeViteServer() {
  if (viteServer) {
    await viteServer.close();
    viteServer = null;
  }
}
