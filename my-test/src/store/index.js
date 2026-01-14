import { createStore } from "vuex";

export default createStore({
  state: () => ({
    leftItems: [],
    rightSelected: null,
  }),

  getters: {
    getRightSelected: (state) => state.rightSelected,
    getLeftItems: (state) => state.leftItems,
  },

  mutations: {
    SET_RIGHT_SELECTED(state, payload) {
      if (state.leftItems !== null && state.rightSelected?.id === payload.id) {
        state.rightSelected = null;
      } else {
        state.rightSelected = payload;
      }
    },
    SET_LEFT_ITEMS(state, payload) {
      // Проверяем, есть ли уже такой объект в массиве
      // Предполагаем, что у объектов есть уникальный id для сравнения
      const existingIndex = state.leftItems.findIndex(
        (item) => item.id === payload.id
      );
      if (existingIndex !== -1) {
        // Если объект уже есть - удаляем его
        state.leftItems.splice(existingIndex, 1);
        console.log("Item removed from leftItems");
      } else if (state.leftItems.length === 6) {
        alert("КОРЗИНА ЗАПОЛНЕНА");
      } else {
        // Если объекта нет - добавляем его
        state.leftItems.push(payload);
        console.log("Item added to leftItems");
      }
    },
  },
});
