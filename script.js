const message = `Дорогой, я рада, что ты это читаешь.
Сегодня ровно 2 месяца с того дня, как мы впервые сказали, что любим.
Мы знали друг друга практически всю жизнь, но разминулись. И вот, во Вселенной мы встретились снова.
Верю, что все не случайно. А еще верю, что мы сошлись так неожиданно и быстро потому, что были очень нужны друг другу.
Спасибо, что ты есть в моей жизни. Что ежедневно я могу ощущать твою поддержку и любовь. И в ответ дарить тебе свою.
Ты подарил мне величайшее счастье, всегда был добр и заботлив. И думая отебе, я знаю, что мы все на свете можем преодолеть, чтобы быть вместе.
Наверное, никто не может быть настолько счастлив, как мы можем быть (и будем) вместе.\n
Благодарю тебя за все и очень скучаю, мой особенный, любимый человек.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
