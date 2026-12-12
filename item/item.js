export async function getItems() {
  try {
    const url =
      "https://raw.githubusercontent.com/ILHAM-gif99/koda-b11-weekly1/a83bcaee72d435a5f0ac1617383aae848effe68e/item.json";
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.log(error);
    return;
  }
}

let cartItems = [];
let historyItems = [];

export { cartItems, historyItems };
