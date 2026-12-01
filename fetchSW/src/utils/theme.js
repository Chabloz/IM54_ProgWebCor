import { getNode } from './dom.js';

export function switchTheme() {
 const theme = getNode('body').dataset.theme;
 const themeNew = theme === 'light' ? 'dark' : 'light';
 getNode('body').dataset.theme = themeNew;
 localStorage.setItem('theme', themeNew);
}

export function loadDefaultTheme() {
  if (localStorage.getItem('theme')) {
    getNode('body').dataset.theme = localStorage.getItem('theme');
    return;
  }
  const themeOs = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  localStorage.setItem('theme', themeOs);
  getNode('body').dataset.theme = themeOs;
}