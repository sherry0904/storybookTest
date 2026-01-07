import MyModal from './MyModal.vue';

export default {
    title: "我的組件庫/模態框",
    component: MyModal,
    tags: ['autodocs'],
    argTypes: {
        // 監聽 emit 事件，讓 Actions 面板有輸出
        onClose: { action: '關閉彈窗' },
        onConfirm: { action: '點擊確認' }
    },
};

// 狀態 1: 關閉中（這是預設，進去會看不到東西，要去 Controls 手動打開）
export const 預設關閉 = {
    args: {
        isOpen: false,
        title: "預設關閉的視窗",
    },
};

// 狀態 2: 直接開啟（方便測試）
export const 直接開啟 = {
    args: {
        isOpen: true,
        title: "重要通知",
    },
};