let heart = document.querySelector('.heart')
let card = document.querySelector('.card')
let box = document.querySelector('#box')
heart.addEventListener('click', function() {
    card.setAttribute("style", "opacity:0");
    let x = document.createElement("audio");
    x.setAttribute("src", "qlx.mp3");
    x.setAttribute("autoplay", "autoplay");
    
    // 打字效果
    let i = 0
    let str = 'Kiara Ardelia ちゃん、お誕生日おめでとうございます！この5年間、一緒に素敵な時間を過ごせたことに心から感謝しています。あなたと共に過ごした日々は私の宝物です。これからも健康で幸せな毎日が続きますように、心から願っています。未来があなたにとって素晴らしいものでありますように。いつもありがとう。これからもよろしくね。'
    let strp = ''
    
    function print()
    {
        if (str[i] == '<')
        {
            document.getElementById("box").innerHTML = strp + "<br><br>+'|'";
            strp += "<br><br>";
        }
        else
        {
            strp += str[i];
            box.innerHTML = strp + '|';
        }
        i++;
    }
    
    // Fungsi untuk menambahkan foto
    function addPhoto() {
        const photo = document.createElement('img');
        photo.id = 'photo';
        photo.src = 'pianreq.jpg';
        photo.alt = 'Special Photo for Kiara Ardelia';
        box.appendChild(photo);
        
        // Tambahkan efek fade in setelah sedikit delay
        setTimeout(() => {
            photo.classList.add('show');
        }, 500);
    }
    
    setTimeout(() => {
        let printid = setInterval(() => {
            print();
            if (i == str.length) {
                clearInterval(printid);
                // Setelah pesan selesai, tambahkan foto
                setTimeout(addPhoto, 500);
            }
        }, 190);
    }, 5500);
    
    // 背景出现
    function appearBackground() {
        setTimeout(() => {
            box.style.opacity = 1
        }, 1500)
    }
    appearBackground()
    
})