<template>
  <div class="card-article">
    <span class="card-shadow" :style="`box-shadow: 0 30px 60px 0 ${shadowColor};`"></span>
    <!-- サイトの公開が終わっている時はリンクにしない -->
    <component
      :is="siteClosed ? 'span' : 'a'"
      v-bind="siteClosed ? { 'aria-disabled': 'true' } : { href: externalLink, target: '_blank', rel: 'noopener' }"
      class="card-link"
      :class="{ 'is-closed': siteClosed }"
    >
      <span class="card-inner">
        <span class="card-title-wrapper-01">
          <span class="card-title-wrapper-01-block"> ・ </span>
          <span class="card-title-wrapper-01-block"> LIVE </span>
        </span>
        <span class="card-title-wrapper-02"> <span class="card-title-wrapper-02-block">YOU CAN SEE PROJECT NAME IS LIVE. AND IF YOU SEE IT, COME BACK HERE</span></span>
        <span class="card-title-wrapper-03">
          <span class="pc-only">
            <AppTextAnimation :state="state" :rotate="$BASEROTATE.left" :text="'VISIT SITE'" :sp-animation="false" />
          </span>
          <span class="sp-only"> VISIT SITE </span>
        </span>
      </span>
    </component>
    <!-- サイトの公開が終わっている時に、カードの上に薄く黒をかける -->
    <span v-if="siteClosed" class="card-closed-cover"></span>
  </div>
</template>

<script>
export default {
  /**
   * shadowColor : 影の色
   * externalLink : 外部リンク
   * siteClosed : サイトの公開が終わっているか。true の時はリンクにせず、薄く黒をかける
   * state : テキストアニメーションの状態を変更するprops
   */
  props: {
    shadowColor: {
      type: String,
      default: '',
    },
    externalLink: {
      type: String,
      default: '',
    },
    siteClosed: {
      type: Boolean,
      default: false,
    },
    state: {
      type: String,
      default: '',
    },
  },
}
</script>

<style scoped lang="scss">
.card-article {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 12px 13px;
  background-color: $white;
  border-radius: 7px;
}

.card-inner {
  display: block;
  position: relative;
  height: 100%;
}

.card-link {
  display: block;
  width: 100%;
  height: 100%;
  text-align: left;
  line-height: 1;
}

.card-title-wrapper-01 {
  display: block;
  margin: 0 0 10px 0;
}

.card-title-wrapper-01-block {
  display: block;
  font-size: 12px;
  font-family: $helvetica;
  line-height: 1.2;

  &:first-of-type {
    font-size: 36px;
    text-indent: -4px;
    line-height: 0.6;
  }
}

.card-title-wrapper-02 {
  font-size: 10px;
}

.card-title-wrapper-02-block {
  display: block;
  width: 110%;
  font-size: 11px;
  font-family: $helvetica;
  letter-spacing: 0.02em;
  line-height: 1.4;
  transform: scale(0.82);
  transform-origin: left;
}

.card-title-wrapper-03 {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  font-size: 50px;
  font-family: $sixcaps;
}

.card-closed-cover {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.24);
  border-radius: 7px;
  // カードのドラッグはそのままできるように、マウスの操作は下のカードに通す
  pointer-events: none;
}

.card-shadow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  box-shadow: 0 30px 60px 0 #101237;
  border-radius: 12px;
  opacity: 0.3;
}

/* stylelint-disable */
.is-windows .card-title-wrapper-01-block {
  &:first-of-type {
    position: relative;
    left: -8px;
  }
}
/* stylelint-enable */
</style>
