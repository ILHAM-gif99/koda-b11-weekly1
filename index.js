const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function getUsers() {
  try {
    const url =
      "https://raw.githubusercontent.com/ILHAM-gif99/koda-b11-weekly1/a83bcaee72d435a5f0ac1617383aae848effe68e/item.json";
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

const myCart = [];
const myHistory = [];

function input(pertanyaan) {
  return new Promise((resolve) => {
    rl.question(pertanyaan, (jawaban) => {
      resolve(jawaban);
    });
  });
}

async function menu() {
  console.log(" ========================================");
  console.log("|                 MENU                   |");
  console.log(" ========================================");
  const listMenu = await getUsers();
  for (let i = 0; i < listMenu.length; i++) {
    console.log("|" + listMenu[i].category.padEnd(40) + "|");
  }
  console.log(" ========================================");
  const answer = await input("Pilih menu: ");
  const choice = Number(answer);
  if (!Number.isInteger(choice) || choice < 1 || choice > listMenu.length) {
    console.log("Kategori tidak ada");
    menu();
    return;
  }

  const menuChoice = listMenu[choice - 1];
  console.log(" ========================================");
  console.log("|              CHOICE MENU               |");
  console.log(" ========================================");
  let i = 0;
  while (i < menuChoice.menu.length) {
    console.log(
      menuChoice.menu[i].name + " --- " + "Rp. " + menuChoice.menu[i].price,
    );
    i++;
  }

  console.log(" ========================================");

  const pilihan = Number(await input("Pilih menu: "));
  console.log(" ========================================");
  const pilihMenu = menuChoice.menu[pilihan - 1];
  if (
    !Number.isInteger(pilihan) ||
    pilihan < 1 ||
    pilihan > menuChoice.menu.length
  ) {
    console.log("Menu tidak ada");
    await menu();
    return;
  }
  const qty = Number(await input("Pilih jumlah: "));
  console.log(" ========================================");

  if (!Number.isInteger(qty) || qty < 1) {
    console.log("Masukkan minimal 1");
    return;
  }

  const orders = {
    order: pilihMenu,
    jumlah: qty,
    subtotal: pilihMenu.price * qty,
  };
  myCart.push(orders);

  console.log("Pesanan kamu sudah masuk ke keranjang");
  await afterOrder();
}

async function afterOrder() {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Cart             │");
  console.log(" │  3. Order again      │");
  console.log("  ====================== ");

  const answer = await input("Pilihan kamu: ");
  const choice = Number(answer);
  switch (choice) {
    case 1:
      return await dash();
    case 2:
      return await cart();
    case 3:
      return await menu();
    default:
      console.log("Pilihan tidak ada");
      return await afterOrder();
  }
}

async function cart() {
  console.log("=========== CART ==========");
  const cartNew = myCart;
  if (cartNew.length === 0) {
    console.log("  ==== CART IS EMPTY === ");
    console.log(" ");
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │  1. Order            │");
    console.log(" │  2. Dashboard        │");
    console.log("  ====================== ");
    const answer = await input("Pilihan kamu: ");
    const choice = Number(answer);
    if (choice == 1) {
      await menu();
    } else if (answer == 2) {
      await dash();
    } else {
      console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!");
      await cart();
      return;
    }
    return;
  }
  cartNew.forEach(({ order, jumlah, subtotal }) => {
    console.log("  ============================");
    console.log(" |         ORDER LIST         │");
    console.log(" |============================|");
    console.log(" |" + "Nama :" + order.name);
    console.log(" |" + "Price :" + order.price);
    console.log(" |" + "Quantity :" + jumlah);
    console.log(" |" + "Subtotal :" + subtotal);
    console.log("  ============================ ");
  });
  await afterCart();
}

async function afterCart() {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Pesan lagi       │");
  console.log(" │  3. Checkout         │");
  console.log("  ====================== ");

  const answer = await input("Pilihan kamu: ");
  const choice = Number(answer);

  if (choice == 1) {
    await dash();
  } else if (choice == 2) {
    await menu();
  } else if (choice == 3) {
    await checkOut();
  } else {
    console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!");
    await afterCart();
    return;
  }
  return;
}

async function checkOut() {
  try {
    const cartNew = myCart;

    if (cartNew.length === 0) {
      throw new Error("Keranjang masih kosong!");
    }

    const totalPembayaran = cartNew.reduce((total, item) => {
      return total + item.subtotal;
    }, 0);
    const transaksi = {
      tanggal: new Date(),
      order: [...cartNew],
      total: totalPembayaran,
      status: "Belum bayar",
    };
    myHistory.push(transaksi);
    myCart.length = 0;
    console.log(" =======================");
    console.log("|   Checkout Berhasil   |");
    console.log(" =======================");
    await dash();
  } catch (error) {
    console.log("Checkout gagal: ", error.message);
  }
}

async function history() {
  console.log("  ====      CART     === ");

  const historyNew = myHistory;
  if (historyNew.length === 0) {
    console.log("  ==== CART IS EMPTY === ");
    console.log(" ");
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │  1. Order            │");
    console.log(" │  2. Dashboard        │");
    console.log("  ====================== ");
    const answer = await input("Pilihan kamu: ");
    const choice = Number(answer);
    if (choice == 1) {
      await menu();
    } else {
      await dash();
    }
  }
  historyNew.forEach((transaksi, index) => {
    console.log("  ================================");
    console.log(` |       TRANSAKSI #${index + 1}       |`);
    console.log(" |================================|");

    transaksi.order.forEach(({ order, jumlah, subtotal }) => {
      console.log(" | Nama     : " + order.name);
      console.log(" | Harga    : Rp " + order.price);
      console.log(" | Jumlah   : " + jumlah);
      console.log(" | Subtotal : Rp " + subtotal);
      console.log(" |--------------------------------|");
    });
    console.log(" | Total    : Rp " + transaksi.total);
    console.log(" | Status   : " + transaksi.status);
    console.log("  ================================");
  });
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Order            │");
  console.log("  ====================== ");
  const answer = await input("Pilihan kamu: ");
  const ch = Number(answer);
  if (ch == "1") {
    await dash();
  } else if (ch == "2") {
    await menu();
  } else {
    console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!");
    await history();
    return;
  }
}

async function dash() {
  console.log(" =========== SELAMAT DATANG =============");
  console.log("|                                        |");
  console.log("|              MENU UTAMA                |");
  console.log(" ========================================");

  const dash = ["1. Menu", "2. Keranjang", "3. Riwayat", "4. Keluar"];

  dash.forEach((item) => {
    console.log("║  " + item.padEnd(38) + "║");
  });

  console.log(" ========================================");

  const choice = await input("Pilih menu: ");

  switch (choice) {
    case "1":
      await menu();
      break;
    case "2":
      await cart();
      break;
    case "3":
      await history();
      break;
    case "4":
      console.log("Terima kasih sudah berkunjung!");
      rl.close();
      break;
    default:
      console.log("Pilihan tidak tersedia!");
      await dash();
      break;
  }
}
dash();
