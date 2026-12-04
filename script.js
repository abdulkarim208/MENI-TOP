const supabaseUrl = "https://jxeqxwgjooivtzgaksvr.supabase.co";
const supabaseKey = "sb_publishable_YWnOcPO_A8j5XAPe_5pSxA_v9FHHVpm";

const supabase = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

const savollar = [
    {
        savol: "Qaysi sport turini yaxshi ko'rasan?",
        variantlar: ["Futbol", "Basketbol", "Boks"],
        togri: 0
    },
    {
        savol: "Qaysi mashinani yaxshi ko'rasan?",
        variantlar: ["Mercedes", "BMW", "Moto"],
        togri: 2
    },
    {
        savol: "Sevimli ranging qaysi?",
        variantlar: ["Qora", "Oq", "Ko'k"],
        togri: 0
    },
    {
        savol: "Qaysi taomni yaxshi ko'rasan?",
        variantlar: ["Osh", "Bilinchik", "Pizza"],
        togri: 0
    },
    {
        savol: "Qaysi telefonni yoqtirasan?",
        variantlar: ["iPhone", "Samsung", "Redmi"],
        togri: 2
    },
    {
        savol: "Qaysi futbol jamoasiga muxlissan?",
        variantlar: ["Real Madrid", "Barcelona", "Manchester City"],
        togri: 0
    },
    {
        savol: "Qaysi davlatga borishni xohlaysan?",
        variantlar: ["AQSH", "Turkiya", "Saudiya"],
        togri: 2
    },
    {
        savol: "Qaysi faslni yaxshi ko'rasan?",
        variantlar: ["Yoz", "Qish", "Bahor"],
        togri: 1
    },
    {
        savol: "Bo'sh vaqtingda nima qilasan?",
        variantlar: ["O'yin o'ynaydi", "Kitob o'qiydi", "Sport bilan shug'ullanadi"],
        togri: 0
    },
    {
        savol: "Qaysi hayvonni yoqtirasan?",
        variantlar: ["Mushuk", "It", "Ot"],
        togri: 2
    }
];

const joy = document.getElementById("savollar");

savollar.forEach((savol, index) => {
    const karta = document.createElement("div");
    karta.className = "savol-karta";

    karta.innerHTML = `
        <h3>${index + 1}-savol</h3>

        <input type="text" id="savol${index}" value="${savol.savol}">

        <p>Javob variantlari:</p>

        ${savol.variantlar.map((variant, i) => `
            <div>
                <input type="text" id="variant${index}_${i}" value="${variant}">

                <label>
                    <input
                        type="radio"
                        name="togri${index}"
                        value="${i}"
                        ${savol.togri === i ? "checked" : ""}
                    >
                    To'g'ri javob
                </label>
            </div>
        `).join("")}
    `;

    joy.appendChild(karta);
});

document.getElementById("saqlash").addEventListener("click", async function () {
    const ismInput = document.getElementById("ism");
    const tugma = document.getElementById("saqlash");
    const xabar = document.getElementById("xabar");
    const ism = ismInput.value.trim();

    if (ism === "") {
        alert("Ismingni kirit!");
        ismInput.focus();
        return;
    }

    if (!window.supabase) {
        xabar.textContent = "Xatolik: Supabase kutubxonasi yuklanmadi. Internet aloqasini tekshiring.";
        return;
    }

    const yangiSavollar = [];

    for (let index = 0; index < savollar.length; index++) {
        const matnInput = document.getElementById(`savol${index}`);
        const matn = matnInput.value.trim();

        const variantlar = [
            document.getElementById(`variant${index}_0`).value.trim(),
            document.getElementById(`variant${index}_1`).value.trim(),
            document.getElementById(`variant${index}_2`).value.trim()
        ];

        const tanlov = document.querySelector(`input[name="togri${index}"]:checked`);

        if (!matn || variantlar.some(v => v === "") || !tanlov) {
            alert(`${index + 1}-savolni to'liq to'ldir!`);
            matnInput.focus();
            return;
        }

        yangiSavollar.push({
            savol: matn,
            variantlar,
            togri: Number(tanlov.value)
        });
    }

    tugma.disabled = true;
    xabar.textContent = "Saqlanmoqda...";

    try {
        const { data, error } = await supabase
            .from("testlar")
            .insert([{ ism, savollar: yangiSavollar }])
            .select("id")
            .single();

        if (error) {
            console.error("Supabase xatosi:", error);
            xabar.textContent = "Saqlanmadi: " + error.message;
            return;
        }

        if (!data?.id) {
            xabar.textContent = "Saqlanmadi: test ID olinmadi.";
            return;
        }

        const testHavola = new URL("test.html", window.location.href);
        testHavola.searchParams.set("id", data.id);

        xabar.textContent = "Testing muvaffaqiyatli yaratildi! Havolang: ";

        const havola = document.createElement("a");
        havola.href = testHavola.href;
        havola.textContent = testHavola.href;
        havola.target = "_blank";

        xabar.appendChild(havola);
    } catch (xato) {
        console.error("Saqlash xatosi:", xato);
        xabar.textContent = "Saqlanmadi: " + (xato.message || "Tarmoq yoki server bilan aloqa xatosi.");
    } finally {
        tugma.disabled = false;
    }
});