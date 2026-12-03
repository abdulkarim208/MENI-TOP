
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

        <input
            type="text"
            id="savol${index}"
            value="${savol.savol}"
        >

        <p>Javob variantlari:</p>

        ${savol.variantlar.map((variant, i) => `
            <div>
                <input
                    type="text"
                    id="variant${index}_${i}"
                    value="${variant}"
                >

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

document.getElementById("saqlash").addEventListener("click", function() {
    const ism = document.getElementById("ism").value.trim();

    if (ism === "") {
        alert("Ismingni kirit!");
        return;
    }

    const yangiSavollar = [];

    savollar.forEach((savol, index) => {
        const matn = document.getElementById(`savol${index}`).value;

        const variantlar = [
            document.getElementById(`variant${index}_0`).value,
            document.getElementById(`variant${index}_1`).value,
            document.getElementById(`variant${index}_2`).value
        ];

        const tanlov = document.querySelector(
            `input[name="togri${index}"]:checked`
        );

        if (!tanlov || !matn.trim() || variantlar.some(v => !v.trim())) {
            alert(`${index + 1}-savolni to'liq to'ldir!`);
            return;
        }

        yangiSavollar.push({
            savol: matn,
            variantlar: variantlar,
            togri: Number(tanlov.value)
        });
    });

    if (yangiSavollar.length !== 10) return;

    const malumot = {
        ism: ism,
        savollar: yangiSavollar
    };

    localStorage.setItem("meniTop", JSON.stringify(malumot));

    document.getElementById("xabar").textContent =
        "Ma'lumotlaring muvaffaqiyatli saqlandi! ⭐";
});
