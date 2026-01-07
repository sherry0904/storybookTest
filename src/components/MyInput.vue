<template>
    <div class="input-group">
        <label>{{ label }}</label>
        <input
            type="text" 
            :placeholder="placeholder"
            :style="{ '--focus-color': focusColor }"
            @input="$emit('update:modelValue', $event.target.value)"
        />
    </div>
</template>

<script setup>
    defineProps({
        label: { type: String, default: "姓名" },
        placeholder: { type: String, default: "請輸入內容" },
        focusColor: { type: String, default: "#409eff" },
    });

    defineEmits(["update:modelValue"]);
</script>

<style scoped>
    .input-group {
        display: flex; flex-direction: column; gap: 8px; width: 200px; 
    }
    input {
        padding: 8px;
        border: 1px solid #ccc;
        border-radius: 4px;
        outline: none;
    }
    /* 這裡使用了 Props 傳進來的顏色 */
    input:focus {
        border-color: var(--focus-color);
        box-shadow: 0 0 5px var(--focus-color);
    }
</style>