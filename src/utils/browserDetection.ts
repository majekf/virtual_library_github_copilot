export const getBrowserInfo = () => {
  const userAgent = navigator.userAgent;
  const isChrome = /Chrome/.test(userAgent) && /Google Inc/.test(navigator.vendor);
  const isEdge = /Edg/.test(userAgent);
  const isFirefox = /Firefox/.test(userAgent);
  const isSafari = /Safari/.test(userAgent) && !/Chrome/.test(userAgent);
  const isVSCodeBrowser = /VS Code/.test(userAgent) || window.location.href.includes('vscode-webview');

  // Check WebGL support
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') as WebGLRenderingContext | null;
  const webglSupported = !!gl;
  
  let webglInfo = '';
  if (gl) {
    try {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        webglInfo = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      }
    } catch (e) {
      webglInfo = 'WebGL info unavailable';
    }
  }

  return {
    userAgent,
    isChrome,
    isEdge,
    isFirefox,
    isSafari,
    isVSCodeBrowser,
    webglSupported,
    webglInfo
  };
};

export const logBrowserInfo = () => {
  const info = getBrowserInfo();
  console.log('Browser Detection:', info);
  return info;
};