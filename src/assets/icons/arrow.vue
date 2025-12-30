<template>
  <svg :width="props.width" :height="props.height" viewBox="0 0 16 16" :fill="props.color" :stroke="props.color"
       xmlns="http://www.w3.org/2000/svg" :style="style">
    <g>
      <g id="arrow-left">
        <path id="Vector"
              d="M13.78 6.00001C13.78 6.12668 13.7333 6.25334 13.6333 6.35334L9.28668 10.7C8.58001 11.4067 7.42001 11.4067 6.71335 10.7L2.36668 6.35334C2.17335 6.16001 2.17335 5.84001 2.36668 5.64668C2.56001 5.45334 2.88001 5.45334 3.07335 5.64668L7.42001 9.99334C7.74001 10.3133 8.26001 10.3133 8.58001 9.99334L12.9267 5.64668C13.12 5.45334 13.44 5.45334 13.6333 5.64668C13.7267 5.74668 13.78 5.87334 13.78 6.00001Z"
              :fill="props.color"/>
      </g>
    </g>
  </svg>
</template>


<script setup lang="ts">
import {computed} from 'vue';



const props = withDefaults(defineProps<{
  width?: number;
  height?: number;
  color?: string;
  rotate?: number;
}>(), {
  width: 16,
  height: 16,
  color: 'currentColor',
  rotate: 0
});

const style = computed((): { transform: string } => {
  return {transform: 'rotate(' + props.rotate + 'deg)'}
});

</script>