import MyButton from './MyButton.vue';

export default {
    title: "我的組件庫/按鈕",
    component: MyButton,
    tags: ['autodocs'],
    argTypes: {
        size: { 
            control: 'select', 
            options: ['small', 'medium', 'large'] 
        },
        onClick: { action: '點擊送出' },
    },
};

export const 預設按鈕 = {
    args: {
        label: "點擊送出 ",
    },
};

export const 載入中狀態 = {
    args: {
        label: "上傳中...",
        isLoading: true,
    },
};

export const 禁用狀態 = {
    args: {
        label: "不可點擊",
        disabled: true,
    },
};