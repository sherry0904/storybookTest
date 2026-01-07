import MyInput from "./MyInput.vue";

export default {
    title: "我的組件庫/輸入框",
    component: MyInput,
    argTypes: {
        focusColor: { control: 'color' },
    }
}

export const 預設輸入框 = {
    args: {
        label: "帳號",
        placeholder: "請輸入帳號..."
    }
}

export const 警告狀態 = {
    args: {
        label: "密碼",
        focusColor: "red",
    }
};