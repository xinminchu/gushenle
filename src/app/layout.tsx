import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

export const metadata: Metadata = {
  // 注意：title 不在这里写死，由 LanguageContext 按语言声明式渲染唯一的 <title>。
  // 若两处并存，head 会出现多个 <title>，浏览器只取第一个，英文标题永远不生效。
  description: '快乐炒股 轻松投资，不赌不堵 不气不弃',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: '股神乐',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // tech-2：放开双指缩放（无障碍），不再锁 maximum-scale / user-scalable
  themeColor: '#f8fafc',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="light">
      {/* 主题预置（ES5，老 Safari 可解析）：首屏绘制前按 localStorage 挂 light/dark，避免闪一下 */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('gushenle:theme');if(t==='dark'){document.documentElement.classList.remove('light');document.documentElement.classList.add('dark');}}catch(e){}})();`,
        }}
      />
      {/* 启动探针（ES5 写法，老 Safari 也能解析）：React 8 秒内没挂载且抓到报错，
          或 25 秒还没挂载，就弹横幅。资源加载失败要带 URL（旧版只记 e.message，
          资源错误没有 message，横幅上只剩 undefined，2026-12-18 Sam 手机实测）；
          JS chunk 加载失败多半是缓存了旧页面、引用已被新部署淘汰的 chunk，
          自动刷新一次自愈（sessionStorage 防死循环），不用清网站数据丢账本。 */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){window.__gsl_boot={errors:[]};function pushErr(m){if(window.__gsl_boot.errors.length<5){try{window.__gsl_boot.errors.push(String(m).slice(0,300))}catch(e){}}}function reloadOnce(){try{var k='gsl_chunk_reload_ts';var last=Number(sessionStorage.getItem(k)||0);if(Date.now()-last>60000){sessionStorage.setItem(k,String(Date.now()));location.reload();return true}}catch(e){}return false}window.addEventListener('error',function(e){var t=e&&e.target;var url=t&&(t.src||t.href);if(url){pushErr('resource: '+(t.tagName||'')+' '+url);if(/\\.js(\\?|$)/.test(url)&&!window.__gsl_alive)reloadOnce();return}var msg=(e&&e.message)||'';var err=e&&e.error;if(err&&(err.name||err.stack))msg=(err.name?err.name+': ':'')+msg+' @ '+String(err.stack||'').split(String.fromCharCode(10))[1];if(e&&e.filename)msg+=' ('+e.filename.split('/').pop()+':'+e.lineno+')';pushErr(msg||'unknown error')},true);window.addEventListener('unhandledrejection',function(e){var r=e.reason;pushErr('promise: '+((r&&r.name)?r.name+': ':'')+((r&&r.message)||r||'unknown'))});function showBanner(withErr){if(document.getElementById('gsl-boot-fail'))return;var d=document.createElement('div');d.id='gsl-boot-fail';d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#7f1d1d;color:#fff;padding:12px 14px;border-radius:12px;font-size:13px;line-height:1.7;box-shadow:0 8px 30px rgba(0,0,0,.5)';var html='页面没能正常启动，按钮会点不动。<br>先点下面「刷新重试」；还不行就把系统升级到最新版再打开。<br>不要清除网站数据，账本记在本地，清了会丢。';if(withErr&&window.__gsl_boot.errors.length){html+='<br><span style="opacity:.75;font-size:11px;word-break:break-all">错误信息：'+window.__gsl_boot.errors.slice(0,3).join(' | ').replace(/</g,'&lt;')+'</span>'}html+='<br><span id="gsl-boot-reload" style="display:inline-block;margin-top:6px;padding:4px 14px;border:1px solid rgba(255,255,255,.5);border-radius:999px;font-size:12px">刷新重试</span> <span id="gsl-boot-ok" style="display:inline-block;margin-top:6px;padding:4px 14px;border:1px solid rgba(255,255,255,.5);border-radius:999px;font-size:12px">知道了</span>';d.innerHTML=html;document.body.appendChild(d);document.getElementById('gsl-boot-reload').onclick=function(){location.reload()};document.getElementById('gsl-boot-ok').onclick=function(){d.parentNode.removeChild(d)}}setTimeout(function(){if(!window.__gsl_alive&&window.__gsl_boot.errors.length)showBanner(true)},8000);setTimeout(function(){if(!window.__gsl_alive)showBanner(window.__gsl_boot.errors.length>0)},25000);})();`,
        }}
      />
      <body className="bg-slate-950 text-slate-100 antialiased select-none min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}