<template>
  <span v-html="data.template"/>
</template>

<script setup>

const props = defineProps({
  name: {
    type: String
  },
  size: {
    type: String,
    default: '20'
  },
  color: {
    type: String,
    default: 'black'
  },
  textColor: {
    type: String,
    default: 'black'
  },
  type: {
    type: String,
    default: 'filled'
  },
});

const data = reactive({
  template: '',
});

const getData = () => {
  // Path to the external SVG file
  const svgFilePath = '/icons/' + props.type + '/' + props.name + '.svg';

  fetch(svgFilePath)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.text(); // Return the raw SVG data as text
      })
      .then(svgData => {
        // Now you have the SVG data in svgData
        data.template = svgData.replaceAll('width="24" height="24"','width="' + props.size + '" height="' + props.size + '"').replaceAll('fill="black"','fill="' + props.color + '"');
      })
      .catch(error => {
        console.error('Error fetching the SVG file:', error);
      });
}

getData();

watch(() => props.color, () => {
  getData();
});

watch(() => props.type, () => {
  getData();
});

watch(() => props.size, () => {
  getData();
});

watch(() => props.name, (newVal) => {
  getData();
});

</script>