// Links to other sites (GitHub, LinkedIn, repositories).
// On your own site they open in a new tab. Inside a preview frame (like Claude's),
// new tabs are blocked, so there they are plain links that the viewer opens itself.
const inFrame = (() => { try { return window.self !== window.top } catch { return true } })()
export const ext = inFrame ? {} : { target: '_blank', rel: 'noreferrer' }
