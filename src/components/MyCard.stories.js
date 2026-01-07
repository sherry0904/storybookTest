import MyCard from "./MyCard.vue";

export default {
  title: "我的組件庫/使用者卡片",
  component: MyCard,
  argTypes: {
    level: { 
        control: 'select', 
        options: ["normal", "gold"] 
    },
    onAddFriend: { action: 'add-friend 被觸發了！' }, 
    // 注意：Storybook 習慣用 on + 事件名稱（大寫開頭）來匹配 Vue 的 emit
  }
};

// 1. 預設狀態（具名匯出）
export const 一般卡 = {
  args: {
    name: "陳小美",
    description: '我是前端小白，正在學 Storybook！',
  }
};


// 2. 黃金會員狀態（具名匯出）
export const 金卡 = {
  args: {
    name: "陳大文",
    avatar: 'https://placehold.co/100/gold/white',
    description: '我有錢，給我最好的樣式！',
    level: "gold"
  }
};