
const supabaseUrl = "https://jxeqxwgjooivtzgaksvr.supabase.co";
const supabaseKey = "sb_publishable_YWnOcPO_A8j5XAPe_5pSxA_v9FHHVpm";

const supabase = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

const joy = document.getElementById("testSavollar");
const sarlavha = document.getElementById("sarlavha");
const tugma = document.getElementById("yakunlash");
const natija = document.getElementById("natija");

const testId = new URLSearchParams(window.location.search).get("id");

let malumot = null;

async function testniYuklash() {
    if (!testId) {
        sarlavha.textContent = "Test havolasi noto'g'ri!";
        tugma.style.display = "none";
        return;
    }

    const { data, error } = await supabase
        .from("testlar")
        .select("ism, savollar")
        .eq("id", testId)
        .single();

    if (error || !data) {
        sarlavha.textContent = "Test topilmadi!";
        tugma.style.display = "none";
        return;
    }

    malumot = data;

    sarlavha.textContent =
        `${malumot.ism}ni qanchalik yaxshi bilasan?`;

    malumot.savollar.forEach((savol, index) => {
        const karta = document.createElement("div");
        karta.className = "savol-karta";

        karta.innerHTML = `
            <h3>${index + 1}. ${savol.savol
                .replace("ko'rasan", "ko'radi")
                .replace("yoqtirasan", "yoqtiradi")
                .replace("xohlaysan", "xohlaydi")
                .replace("qilasan", "qiladi")
                .replace("muxlissan", "muxlis")}</h3>

            ${savol.variantlar.map((variant, i) => `
                <label class="javob-variant">
                    <input type="radio"
                        name="javob${index}" value="${i}">
                    <span>${variant
                        .replace("o'ynayman", "o'ynaydi")
                        .replace("o'qiyman", "o'qiydi")
                        .replace("shug'ullanaman", "shug'ullanadi")}</span>
                </label>
            `).join("")}
        `;

        joy.appendChild(karta);
    });
}

testniYuklash();

tugma.addEventListener("click", function() {
    if (!malumot) return;

    let ball = 0;

    for (let i = 0; i < malumot.savollar.length; i++) {
        const javob = document.querySelector(
            `input[name="javob${i}"]:checked`
        );

        if (!javob) {
            alert(`${i + 1}-savolga javob ber!`);
            return;
        }

        if (Number(javob.value) === malumot.savollar[i].togri) {
            ball++;
        }
    }

    let sarlavhaNatija = "";
    let izoh = "";

    if (ball === 10) {
        sarlavhaNatija = "🏆 Mukammal natija!";
        izoh = "Sen hammasini to'g'ri topding!";
    } else if (ball >= 7) {
        sarlavhaNatija = "🌟 Juda zo'r!";
        izoh = "Ajoyib natija ko'rsatding!";
    } else if (ball >= 4) {
        sarlavhaNatija = "👏 Yaxshi harakat!";
        izoh = "Yana ozgina mashq qil!";
    } else {
        sarlavhaNatija = "💪 Yana urinib ko'r!";
        izoh = "Keyingi safar yanada yaxshi bo'ladi!";
    }

    natija.innerHTML = `
        <div class="natija-oyna">
            <div class="kubok">🏆</div>
            <h2>${sarlavhaNatija}</h2>
            <div class="ball">${ball}/10</div>
            <p>${izoh}</p>
            <button onclick="location.reload()">Qayta ishlash</button>
        </div>
    `;

    natija.classList.add("natija-faol");
});
