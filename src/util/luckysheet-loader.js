/**
 * 简洁的本地 Luckysheet 加载器
 * 仅加载必需的 Luckysheet 资源
 */

// 加载状态
let isLoaded = false;
let isLoading = false;
let loadPromise = null;

import $ from 'jquery';
window.$ = window.jQuery = $;

// 本地资源路径配置
const LOCAL_PATHS = {
  css: [
    '/subapp/JXZL/luckysheet/plugins/css/pluginsCss.css',
    '/subapp/JXZL/luckysheet/plugins/plugins.css',
    '/subapp/JXZL/luckysheet/css/luckysheet.css',
    '/subapp/JXZL/luckysheet/assets/iconfont/iconfont.css'
  ],
  js: [
    '/subapp/JXZL/luckysheet/plugins/js/jquery.min.js', // 确保路径可访问
    '/subapp/JXZL/luckysheet/plugins/js/plugin.js',
    '/subapp/JXZL/luckysheet/luckysheet.umd.js'
  ]
};

/**
 * 加载单个资源
 */
function loadResource(url, type) {
  return new Promise((resolve, reject) => {
    // 检查是否已加载
    const selector = type === 'css' 
      ? `link[href="${url}"]`
      : `script[src="${url}"]`;
    
    if (document.querySelector(selector)) {
      resolve();
      return;
    }

    const element = document.createElement(type === 'css' ? 'link' : 'script');
    
    if (type === 'css') {
      element.rel = 'stylesheet';
      element.href = url;
    } else {
      element.src = url;
    }
    
    element.onload = resolve;
    element.onerror = () => reject(new Error(`加载失败: ${url}`));
    
    document.head.appendChild(element);
  });
}


/**
 * 加载 Luckysheet 资源
 */
export async function loadLuckysheet() {

  window.module = window.module || { exports: {} }; window.exports = window.module.exports;

  // 已加载则直接返回
  if (isLoaded && window.luckysheet) {
    return window.luckysheet;
  }
  
  // 正在加载则返回现有 Promise
  if (isLoading) {
    return loadPromise;
  }
  
   if (typeof module === 'undefined') {
    window.module = { exports: {} };
    }
    if (typeof exports === 'undefined') {
    window.exports = window.module.exports;
    }

  isLoading = true;
  
  loadPromise = new Promise(async (resolve, reject) => {
    try {
      // 并行加载 CSS
      const cssPromises = LOCAL_PATHS.css.map(url => loadResource(url, 'css'));
      await Promise.all(cssPromises);
      
      // 顺序加载 JS（有依赖关系）
      for (const url of LOCAL_PATHS.js) {
        await loadResource(url, 'js');
      }
      
      // 验证加载是否成功
      await new Promise((checkResolve) => {
        const check = () => {
          if (window.luckysheet && window.luckysheet.create) {
            isLoaded = true;
            isLoading = false;
            checkResolve();
          } else {
            setTimeout(check, 50);
          }
        };
        check();
      });
      
      resolve(window.luckysheet);
    } catch (error) {
      isLoading = false;
      reject(error);
    }
  });
  
  return loadPromise;
}

/**
 * 检查是否已加载
 */
export function isLuckysheetLoaded() {
  return isLoaded && window.luckysheet && window.luckysheet.create;
}

/**
 * 清理资源（谨慎使用）
 */
export function cleanup() {
  // 清理 CSS
  LOCAL_PATHS.css.forEach(url => {
    const el = document.querySelector(`link[href="${url}"]`);
    if (el) el.parentNode?.removeChild(el);
  });
  
  // 清理 JS
  LOCAL_PATHS.js.forEach(url => {
    const el = document.querySelector(`script[src="${url}"]`);
    if (el) el.parentNode?.removeChild(el);
  });
  
  isLoaded = false;
  isLoading = false;
  loadPromise = null;
  window.luckysheet = null;
}

/**
 * 初始化表格（简化接口）
 */
export async function initSheet(containerId, options = {}) {
  const luckysheet = await loadLuckysheet();
  
  const defaultOptions = {
    container: containerId,
    title: '表格',
    lang: 'zh',
    data: [],
    showinfobar: true,
    showsheetbar: true,
    showtoolbar: true
  };
  
  return luckysheet.create({
    ...defaultOptions,
    ...options
  });
}