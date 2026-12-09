const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const listMenu = [
  { 
    category : "1. Chicken",
    menu :[
      {name: "1. Chicken", price: 21818},
      {name: "2. Super Besar 1", price: 35455},
      {name: "3. Chicken Strips Kombo", price: 21818},
      {name: "4. Super Besar 2", price: 46364},
      {name: "5. Winger BBQ Alc", price: 29091},
      {name: "6. KFC Kombo Winger", price: 31818},
      {name: "7. Winger BBQ Kombo", price: 36364},
      {name: "7. 2 Pcs Crispy Strips", price: 36364},
      {name: "8. KFC Winger", price: 27273},
    ]
  },
  {
    category : "2. Classic",
    menu :[
      {name: "1. New Classic 1", price: 56364},
      {name: "2. New Classic 2", price: 54545},
      {name: "3. KFC Chicken Steak", price: 31364},
      {name: "4. KFC Coleslaw", price: 12273},
      {name: "5. New Classic 3", price: 57273},
      {name: "6. Classic Combo", price: 51364},
      {name: "7. KFC Chicken Sliders Large", price: 48182},
      {name: "8. KFC Chicken Sliders Personal", price: 12273},
      {name: "9. KFC Coleslaw Large", price: 13673},
    ]
  },
  {
    category : "3. Box",
    menu :[
      {name: "1. Super Treat 4", price: 144545},
      {name: "2. Super Treat 7", price: 159091},
      {name: "3. Kombo Duo Superstar", price: 93726},
      {name: "4. Kombo Triple SuperStar", price: 150544},
      {name: "5. New Super Komplit 1", price: 43636},
      {name: "6. New Super Komplit 2", price: 55455},
      {name: "7. New Super Komplit 3", price: 64545},
    ]
  },
  {
    category : "4. Bucket & Sharing",
    menu :[
      {name: "1. 3 Pcs Chicken", price: 59091},
      {name: "2. 5 Pcs Chicken", price: 96364},
      {name: "3. Winger Bucket", price: 95455},
      {name: "4. 9 Pcs Chicken", price: 169091},
      {name: "5. Snack Bucket Barbeque 1", price: 89091},
      {name: "6. Snack Bucket Barbeque 2", price: 79091},
    ]
  },
  {
    category : "5. Bowl/Burger",
    menu :[
      {name: "1. SPaghetti Supreme Kombo", price: 22727},
      {name: "2. Nasi Uduk Combo", price: 25455},
      {name: "3. Twisty Combo", price: 35455},
      {name: "4. Yakiniku Don Combo", price: 22727},
      {name: "5. Oriental Don Combo", price: 22727},
      {name: "6. Kombo Colonel Burger", price: 50000},
      {name: "7. Kombo Crispy Burger", price: 37273},
      {name: "8. Puas Nasi Uduk Extra", price: 24545},
      {name: "9. Puas Burger Extra", price: 24545},
      {name: "10. Puas Noodle Extra", price: 24545},
      {name: "11. Spaghetti Deluxe", price: 11818},
      {name: "12. Spaghetti Supreme", price: 18182},
    ]
  },
  {
    category : "6. Snack/Sides",
    menu :[
      {name: "1. Rice", price: 11818},
      {name: "2. Uduk Rice", price: 13636},
      {name: "3. French Fries Large", price: 23637},
      {name: "4. French Fries", price: 19091},
      {name: "5. Fun Fries BBQ", price: 25455},
      {name: "6. Twisty", price: 15455},
      {name: "7. KFC Soup", price: 11818},
      {name: "8. Cream Soup", price: 11818},
      {name: "9. Corn Cream Soup", price: 11818},
      {name: "10. Perkedel", price: 10000},
      {name: "11. CHicken Ball BBQ", price: 15454},
      {name: "12. CHicken Ball Original", price: 14545},
    ]
  },
  {
    category : "7. Beverage",
    menu :[
      {name: "1. Coca Cola Medium", price: 11818},
      {name: "2. Sprite Medium", price: 11818},
      {name: "3. Fanta Medium", price: 11818},
      {name: "4. Coca Cola Zero Medium", price: 11818},
      {name: "5. Mineral Water", price: 9091},
      {name: "6. Ichi Ocha", price: 11818},
      {name: "7. Cola FLoat", price: 10909},
      {name: "8. Fanta Float", price: 10909},
      {name: "9. Sprite Float", price: 10909},
      {name: "10. Mocha Float", price: 16364},
      {name: "11. Mango Float", price: 12727},
      {name: "12. Iced Milo", price: 14545},
    ]
  },
  {
    category : "8. Kids Meal",
    menu :[
      {name: "1. Chaki Kids Meal A Dessert", price: 33636},
      {name: "2. Chaki Kids Meal B Dessert", price: 33636},
      {name: "3. CKM A Upin Ipin", price: 33636},
      {name: "4. CKM B Upin Ipin", price: 33636},
      {name: "5. CKM C Plus CD", price: 73726},
    ]
  },
  {
    category : "9. Breakfast",
    menu :[
      {name: "1. Combo Original Porridge", price: 14091},
      {name: "2. Combo Chicken Porridge", price: 21818},
      {name: "3. Original Porridge", price: 12727},
      {name: "4. Chicken Porridge", price: 19091},
      {name: "5. Super Breakfast Combo", price: 39090},
    ]
  },
  {
    category : "10. Dessert",
    menu :[
      {name: "1. 1/2 Dozen Donut", price: 48182},
      {name: "2. Donut", price: 9091},
      {name: "3. Pukis 2 Pcs", price: 13636},
      {name: "4. Pukis 3 Pcs", price: 20000},
      {name: "5. Pukis 5 Pcs", price: 31818},
      {name: "6. Choconut Sundae", price: 10000},
      {name: "7. Soft Ice Cream", price: 7273},
      {name: "8. Koolz Chocolate", price: 15455},
    ]
  },
]
const myCart = []
const myHistory = []

function input(pertanyaan){
    return new Promise((resolve) => {
        rl.question(pertanyaan, (jawaban)=>{
            resolve(jawaban)
        })
    })
}

async function menu(){
    console.log(" ========================================")
    console.log("|                 MENU                   |")
    console.log(" ========================================")
    for(let i = 0; i < listMenu.length; i++){
        console.log("|"+listMenu[i].category.padEnd(40)+"|")
    }
    console.log(" ========================================")
    const answer =  await input("Pilih menu: ")
    const choice = Number(answer)
        if(!Number.isInteger(choice) || choice < 1 || choice > listMenu.length){
            console.log("Kategori tidak ada")
            menu()
            return
        }

        const menuChoice = listMenu[choice - 1]
        console.log(" ========================================")
        console.log("|              CHOICE MENU               |")
        console.log(" ========================================")
        let i = 0
        while (i < menuChoice.menu.length) {
          console.log(menuChoice.menu[i].name + " --- " +"Rp. "+ menuChoice.menu[i].price)
          i++
        }
        
        console.log(" ========================================")

        const pilihan = Number(await input("Pilih menu: "))
        console.log(" ========================================")
        const pilihMenu = menuChoice.menu[pilihan - 1]
        if(!Number.isInteger(pilihan) || pilihan < 1 || pilihan > menuChoice.menu.length){
            console.log("Menu tidak ada")
            await menu()
            return
        }
        const qty = Number(await input("Pilih jumlah: "))
        console.log(" ========================================")

        if(!Number.isInteger(qty) || qty < 1 ){
            console.log("Masukkan minimal 1")
            return
        }

        const orders = {
            order : pilihMenu,
            jumlah : qty,
            subtotal : pilihMenu.price * qty
        }
        myCart.push(orders)

        console.log("Pesanan kamu sudah masuk ke keranjang")
        await afterOrder()

}

async function afterOrder(){
  
    console.log("  ====================== ")
    console.log(" |         MENU         │")
    console.log(" |======================|")
    console.log(" │  1. Dashboard        │")
    console.log(" │  2. Cart             │")
    console.log(" │  3. Order again      │")
    console.log("  ====================== ")

    const answer = await input("Pilihan kamu: ")
    const choice = Number(answer)
    switch (choice) {
        case 1:
            return await dash()
        case 2:
            return await cart()
        case 3:
            return await menu()
        default:
            console.log("Pilihan tidak ada")
            return await afterOrder()
    }

}

async function cart(){
    console.log("=========== CART ==========")
    const cartNew = myCart
    if(cartNew.length === 0){

        console.log("  ==== CART IS EMPTY === ")
        console.log(" ")
        console.log("  ====================== ")
        console.log(" |         MENU         │")
        console.log(" |======================|")
        console.log(" │  1. Order            │")
        console.log(" │  2. Dashboard        │")
        console.log("  ====================== ")
        const answer  = await input("Pilihan kamu: ")
        const choice = Number(answer)
        if(choice == 1){
              await menu()
            } else if(answer == 2){
              await dash()
            } else{
              console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
              await cart()
              return
            }
        return
    }
    cartNew.forEach(({order, jumlah, subtotal}) => {
      console.log("  ============================")
      console.log(" |         ORDER LIST         │")
      console.log(" |============================|")
      console.log(" |"+"Nama :" + order.name)
      console.log(" |"+"Price :" + order.price)
      console.log(" |"+"Quantity :" + jumlah)
      console.log(" |"+"Subtotal :" + subtotal)
      console.log("  ============================ ")
    })
    await afterCart()
}

async function afterCart(){
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Pesan lagi       │");
  console.log(" │  3. Checkout         │");
  console.log("  ====================== ");

  const answer = await input("Pilihan kamu: ")
  const choice = Number(answer)

  if(choice == 1){
    await dash()
  }else if(choice == 2){
    await menu()
  }else if(choice == 3){
    await checkOut() 
  }else{
    console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
    await afterCart()
    return
  }
  return
}

async function checkOut(){
 try {
    const cartNew = myCart

    if(cartNew.length === 0){
        throw new Error("Keranjang masih kosong!")
    }

    const totalPembayaran = cartNew.reduce((total, item)=>{
        return total + item.subtotal
    }, 0)
    const transaksi = {
        tanggal : new Date(), 
        order : [...cartNew],
        total : totalPembayaran,
        status: "Belum bayar"
    }
    myHistory.push(transaksi)
    myCart.length = 0
    console.log(" =======================")
    console.log("|   Checkout Berhasil   |")
    console.log(" =======================")
    await dash()
  
 } catch (error) {
    console.log("Checkout gagal: ", error.message)
 }
}

async function history(){
  console.log("  ====      CART     === ")

  const historyNew = myHistory
  if(historyNew.length === 0){
      console.log("  ==== CART IS EMPTY === ")
      console.log(" ")
      console.log("  ====================== ")
      console.log(" |         MENU         │")
      console.log(" |======================|")
      console.log(" │  1. Order            │")
      console.log(" │  2. Dashboard        │")
      console.log("  ====================== ")
      const answer = await input("Pilihan kamu: ")
      const choice = Number(answer)
      if(choice == 1){
        await menu()
      }else{
        await dash()
      }
  }
  historyNew.forEach((transaksi, index) => {
    console.log("  ================================")
    console.log(` |       TRANSAKSI #${index + 1}       |`)
    console.log(" |================================|")

    transaksi.order.forEach(({order, jumlah, subtotal}) => {
        console.log(" | Nama     : " + order.name)
        console.log(" | Harga    : Rp " + order.price)
        console.log(" | Jumlah   : " + jumlah)
        console.log(" | Subtotal : Rp " + subtotal)
        console.log(" |--------------------------------|")
    })
    console.log(" | Total    : Rp " + transaksi.total)
    console.log(" | Status   : " + transaksi.status)
    console.log("  ================================")
  })
  console.log("  ====================== ")
  console.log(" |         MENU         │")
  console.log(" |======================|")
  console.log(" │  1. Dashboard        │")
  console.log(" │  2. Order            │")
  console.log("  ====================== ")
  const answer = await input("Pilihan kamu: ")
  const ch = Number(answer)
  if(ch == "1"){
    await dash()
  } else if(ch == "2"){
    await menu()
  } else{
    console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!")
    await history()
    return
  }
  
}

async function dash(){
    console.log(" =========== SELAMAT DATANG =============");
    console.log("|                                        |");
    console.log("|              MENU UTAMA                |");
    console.log(" ========================================");

    const dash = [
        "1. Menu",
        "2. Keranjang",
        "3. Riwayat",
        "4. Keluar"
    ];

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
dash()