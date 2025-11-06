import { DefineComponent } from 'vue'

declare const SafeAreaSpacer: DefineComponent<{
  direction?: 'top' | 'bottom' | 'left' | 'right'
  mode?: 'layout' | 'keyboard' | 'hybrid'
  enableAnimation?: boolean
  animationDuration?: number
}>

export default SafeAreaSpacer

