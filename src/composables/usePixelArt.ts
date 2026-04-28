import { onMounted, onUnmounted, ref } from 'vue'

export type PixelState = 'idle' | 'blink' | 'excited' | 'curious' | 'focused' | 'sleeping'

const C: Record<string, string | null> = {
  _: null,
  S: '#c8b49a', H: '#1a1a1a', E: '#000000', W: '#ffffff',
  C: '#000000', P: '#444444', G: '#333333', B: '#222222',
  Z: '#999999', O: '#555555',
}

export const SP: Record<PixelState, string[]> = {
  idle: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSEE__SSEE_SH_________',
    '_________HSSWWSSSWWSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  blink: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSHH__SSHH_SH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  excited: [
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSEE__SSEE_SH_________',
    '_________HSSWWSSSWWSSH__________',
    '_________HSSSSWWWWSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BB______BB___________',
    '__________BB________BB__________',
    'OOOO___________________________O',
    '________________________________',
    '_OOO____________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  curious: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSEE___SEE__SH_________',
    '_________HSWW___SWW_SSH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________CBBBBBBBBBBC__________',
    '___________CBBBBBBBC____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  focused: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSHH__SSHH_SH_________',
    '_________HSSWW__SSWW_SH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________GBBBBBBG_____________',
    '__________GBBBBBBBBBG___________',
    '_________BBBBBBBBBBBBB__________',
    '_________BBBBBBBBBBBBB__________',
    '__________GBBBBBBBBBG___________',
    '___________GBBBBBBG_____________',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '__________BBBB____BBBB__________',
    '_________BBBBB____BBBBB_________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
  sleeping: [
    '________________________________',
    '________________________________',
    '________________________________',
    '____________HHHHHHHH____________',
    '___________HSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '__________HSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSSH_________',
    '_________HSSHH__SSHH_SH_________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '_________HSSSSSSSSSSSH__________',
    '__________HSSSSSSSSSH___________',
    '___________HHHHHHHH_____________',
    '________________________________',
    '___________CBBBBBBBC____________',
    '__________CBBBBBBBBBC___________',
    '__________BBBBBBBBBBB___________',
    '__________BBBBBBBBBBB___________',
    '___________CBBBBBBBBC___________',
    '________________________________',
    '________________________ZZ______',
    '_______________________ZZZ______',
    '________________________ZZZZ____',
    '____________BB____BB____________',
    '___________BBB____BBB___________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
    '________________________________',
  ],
}

export function usePixelArt(canvasId = 'pixel-canvas') {
  const pixelState = ref<PixelState>('idle')
  const SZ = 6
  let pc: HTMLCanvasElement | null = null
  let pctx: CanvasRenderingContext2D | null = null
  let frame = 0
  let rafId = 0
  let sleepTO: ReturnType<typeof setTimeout> | null = null
  let stateLabel: HTMLElement | null = null

  function drawSprite(name: PixelState) {
    if (!pctx || !pc) return
    pctx.clearRect(0, 0, pc.width, pc.height)
    const rows = SP[name]
    if (!rows) return
    for (let r = 0; r < 32; r++) {
      const row = rows[r] ?? ''
      for (let c = 0; c < 32; c++) {
        const color = C[row[c] ?? '_']
        if (!color) continue
        pctx.fillStyle = color
        pctx.fillRect(c * SZ, r * SZ, SZ, SZ)
      }
    }
  }

  function setPixelState(s: PixelState) {
    pixelState.value = s
    if (stateLabel) stateLabel.textContent = `[ ${s} ]`
    if (sleepTO) clearTimeout(sleepTO)
    if (s !== 'sleeping' && s !== 'excited') {
      sleepTO = setTimeout(() => setPixelState('sleeping'), 4000)
    }
  }

  function animate() {
    frame++
    drawSprite(pixelState.value === 'idle' && frame % 180 < 6 ? 'blink' : pixelState.value)
    rafId = requestAnimationFrame(animate)
  }

  onMounted(() => {
    pc = document.getElementById(canvasId) as HTMLCanvasElement
    if (!pc) return
    pctx = pc.getContext('2d')
    stateLabel = document.getElementById('pixel-state-text')
    setPixelState('idle')
    rafId = requestAnimationFrame(animate)
  })

  onUnmounted(() => {
    cancelAnimationFrame(rafId)
    if (sleepTO) clearTimeout(sleepTO)
  })

  return { setPixelState, pixelState }
}
