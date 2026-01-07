<template>
    <span class="badge" :style="{backgroundColor: color}">
        <slot>{{ text }}</slot>
    </span>
</template>

<script setup>
    defineProps({
        text: { type: String, default: "Tag" },
        color: { type: String, default: "#e0e0e0" },
    });
</script>

<style scoped>
.badge {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    color: white;
    display: inline-block;
    font-weight: bold;
}
</style>