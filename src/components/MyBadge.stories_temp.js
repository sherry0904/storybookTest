import MyBadge from './MyBadge.vue';

export default {
    title: "我的組件庫/標籤",
    component: MyBadge,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: '這是一個用來顯示標籤的元件，可以用於分類或標記內容。'
            }
        }
    }
};

export const 成功狀態 = {
    args: {
        text: "已完成",
        color: "green"
    }
};

export const 錯誤狀態 = {
    args: {
        text: "失敗",
        color: "red"
    }
};

export const 進行中 = {
    args: {
        text: "處理中",
        color: "blue"
    }
};