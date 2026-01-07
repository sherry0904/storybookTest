<template>
    <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-container">
            <header class="modal-header">
                <h3>{{ title }}</h3>
                <button class="close-btn" @click="$emit('close')">&times;</button>
            </header>
            <section class="modal-body">
                <slot>這是彈窗的預設內容，你可以透過 Slot 置換我。</slot>
            </section>
            <footer class="modal-footer">
                <button @click="$emit('confirm')">確定</button>
                <button @click="$emit('close')">取消</button>
            </footer>
        </div>
    </div>
</template>

<script setup>
defineProps({
    isOpen: { type: Boolean, default: false },
    title: { type: String, default: "提示訊息" }
});
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal-container {
    background-color: white;
    border-radius: 8px;
    width: 400px;
    max-width: 90%;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.modal-header {
    padding: 16px;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.close-btn {
    background: none; 
    border: none; 
    font-size: 24px; 
    cursor: pointer;
}

.confirm-btn { 
    background: #409eff; 
    color: white; border: none; 
    padding: 8px 16px; 
    border-radius: 4px; 
    cursor: pointer; 
    width: 100%; 
}

.modal-body {
    padding: 16px;
}

.modal-footer {
    padding: 16px;
    border-top: 1px solid #eee;
    text-align: right;
}

.modal-footer button {
    margin-left: 8px;
}
</style>