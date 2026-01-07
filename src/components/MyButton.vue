<template>
    <button
        class="custom-button"
        :class="[size, {'is-loading': isLoading}]"
        :disabled="disabled || isLoading"
        @click="$emit('click')"
    >
        <span v-if="isLoading" class="loader"></span>

        <span class="button-text">
            <slot>{{ label }}</slot>
        </span>
    </button>
</template>

<script setup>
    defineProps({
        label: { type: String, default: "按鈕" },
        size: { type: String, default: "medium" }, // small, medium, large
        isLoading: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
    });

    defineEmits(["click"]);
</script>

<style scoped>
    .custom-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 6px;
        background-color: #409eff;
        color: white;
        cursor: pointer;
        transition: background-color 0.3s;
        position: relative;
        overflow: hidden;
    }

    .custom-button.small {
        padding: 6px 12px;
        font-size: 12px;
    }

    .custom-button.medium {
        padding: 10px 20px;
        font-size: 14px;
    }

    .custom-button.large {
        padding: 14px 28px;
        font-size: 16px;
    }

    .custom-button:disabled {
        background-color: #a0cfff;
        cursor: not-allowed;
    }

    .custom-button:hover:not(:disabled) {
        background-color: #66b1ff;
    }

    .loader {
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top: 2px solid white;
        border-radius: 50%;
        width: 16px;
        height: 16px;
        animation: spin 1s linear infinite;
        margin-right: 8px;
    }

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
</style>