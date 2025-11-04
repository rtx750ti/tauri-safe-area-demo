import { ref, type Ref } from 'vue'

type SafeAreaInsets = {
  top: Ref<number>
  bottom: Ref<number>
  left: Ref<number>
  right: Ref<number>
}

class SafeArea {
  top: Ref<number>
  bottom: Ref<number>
  left: Ref<number>
  right: Ref<number>

  constructor() {
    this.top = ref(0)
    this.bottom = ref(0)
    this.left = ref(0)
    this.right = ref(0)
  }

  listen() {}

  unListen() {}

  getSafeAreaInsets(): SafeAreaInsets {
    return {
      top: this.top,
      bottom: this.bottom,
      left: this.left,
      right: this.right
    }
  }
}
