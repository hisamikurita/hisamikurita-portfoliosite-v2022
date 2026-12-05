/**
 * ページの読み込みが終わった時に、スクロールを有効にする
 * 遷移した直後にメニューを開くと、メニューを開いた後にページの読み込みが終わり、
 * メニューを開いた時に止めたスクロールが有効に戻って、メニューの裏のページがスクロールできていた。
 * メニューが開いている時は、有効にした後にメニューと同じ止め方(layouts/default.vue)をし直す。
 * メニューを閉じた時は layouts/default.vue がスクロールを有効に戻す
 */
export default ({ app, store }, inject) => {
  inject('enablePageScroll', () => {
    const { isTouch, isNoTouch } = app.$SITECONFIG

    if (isTouch) app.$backfaceScroll(true)
    app.$asscroll.enable({ reset: true })

    if (!store.getters['hambergerMenu/state']) return

    if (isTouch) {
      app.$backfaceScroll(false)
    } else if (isNoTouch) {
      app.$asscroll.disable({ inputOnly: true })
    }
  })
}
