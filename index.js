 // ⚠️ вставь сюда свой токен и чат ID
    const BOT_TOKEN = "7938515914:AAGOLoTV5g27ak6A_SE0dkUw4jk5MvJwAvs";
    const CHAT_ID = "1360251910"; 

    let cart = [];

    function addToCart(name, price) {
      cart.push({ name, price });
      alert(name + " добавлен в корзину!");
    }

    function sendOrder() {
      if (cart.length === 0) {
        alert("Корзина пустая!");
        return;
      }

      let text = "Новый заказ:\n";
      let total = 0;
      cart.forEach(item => {
        text += `${item.name} — $${item.price}\n`;
        total += item.price;
      });
      text += `\nИтого: $${total}`;

      fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text })
      })
      .then(res => res.json())
      .then(data => {
        alert("Заказ отправлен боту!");
        cart = [];
      })
      .catch(err => alert("Ошибка: " + err));
    }

    Telegram.WebApp.ready();