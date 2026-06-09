// NB Test Markazi - 15 ta mavzu uchun chuqurlashtirilgan va qiyinlashtirilgan testlar generatori
const testlarBazasi = {};

// 1. Sonlar va amallar (Oxirgi raqam, qoldiqlar, tublik, nollar soni)
testlarBazasi["Sonlar va amallar"] = Array.from({length: 50}, (_, i) => {
    let n = 2023 + (i % 5);
    let daraja = 400 + i * 4 + 2; 
    let a = 7 + (i % 3);
    let b = 5 + (i % 4);
    let qoldiq_son = a * b * 3 + 2;
    if (i % 3 === 0) {
        return { q: `${n}^${daraja} sonining oxirgi raqamini aniqlang.`, a: "9", b: "1", c: "3", r: "a" };
    } else if (i % 3 === 1) {
        return { q: `Natural n sonini ${a} ga bo'lganda qoldiq ${a-2}, ${b} ga bo'lganda qoldiq ${b-3} chiqadi. Ushbu shartni qanoatlantiruvchi eng kichik uch xonali sonni toping.`, a: `${qoldiq_son + 100}`, b: `${qoldiq_son}`, c: `${qoldiq_son + 120}`, r: "a" };
    } else {
        return { q: `1 dan ${50 + i} gacha bo'lgan ketma-ket natural sonlar ko'paytmasi (faktorial) oxirida nechta nol raqami ishtirok etadi?`, a: `${Math.floor((50+i)/5) + Math.floor((50+i)/25)}`, b: `${Math.floor((50+i)/5)}`, c: `${Math.floor((50+i)/5) + 3}`, r: "a" };
    }
});

// 2. Kasrlar (Cheksiz zanjirlar, murakkab davriy kasrlar va yig'indilar)
testlarBazasi["Kasrlar"] = Array.from({length: 50}, (_, i) => {
    let k = 5 + i;
    if (i % 2 === 0) {
        return { q: `Hisoblang: 1/(1*3) + 1/(3*5) + 1/(5*7) + ... + 1/((2*${k}-1)*(2*${k}+1)) yig'indining qiymatini toping.`, a: `${k}/(2*${k}+1)`, b: `1/(2*${k}+1)`, c: `${k-1}/(2*${k}-1)`, r: "a" };
    } else {
        return { q: `Soddalashtiring va oddiy kasr ko'rinishiga keltiring: 0.${i % 9}(${(i+2)%9}) cheksiz davriy o'nli kasr qiymatini aniqlang.`, a: `${Math.floor(((i%9)*10+((i+2)%9)) - (i%9))}/90`, b: `${(i%9)}/9`, c: `${((i+2)%9)}/99`, r: "a" };
    }
});

// 3. Foiz (Murakkab foizli o'sish, bank foizlari, konsentratsiya va aralashmalar)
testlarBazasi["Foiz"] = Array.from({length: 50}, (_, i) => {
    let m1 = 200 + i * 10;
    let f1 = 10 + (i % 4) * 5;
    let m2 = 300 + i * 5;
    let f2 = 20 + (i % 3) * 5;
    let jami_tuz = (m1 * f1 / 100) + (m2 * f2 / 100);
    let jami_massa = m1 + m2;
    let yakuniy_foiz = Math.round((jami_tuz / jami_massa) * 100);
    if (i % 2 === 0) {
        return { q: `${m1} gramm ${f1}%-li va ${m2} gramm ${f2}%-li tuzli suv aralashmalari birga qo'shilsa, hosil bo'lgan yangi eritmaning konsentratsiyasi necha foiz bo'ladi?`, a: `${yakuniy_foiz}%`, b: `${Math.round((f1+f2)/2)}%`, c: `${yakuniy_foiz + 4}%`, r: "a" };
    } else {
        return { q: `Mahsulot narxi ketma-ket ikki marta bir xil ${10 + (i%3)*5}% ga qimmatlashtirildi. Agar yakuniy narx dastlabkisiga qaraganda sezilarli oshgan bo'lsa, umumiy narx necha foizga ortgan?`, a: `${2*(10 + (i%3)*5) + Math.pow(10 + (i%3)*5, 2)/100}%`, b: `${2*(10 + (i%3)*5)}%`, c: `${Math.pow(10 + (i%3)*5, 2)/100}%`, r: "a" };
    }
});

// 4. Daraja va ildizlar (Irratsional qiymatlar, murakkab radikallar)
testlarBazasi["Daraja va ildizlar"] = Array.from({length: 50}, (_, i) => {
    let a = 3 + (i % 5);
    let ichki = a*a + 8; 
    if (i % 2 === 0) {
        return { q: `Soddalashtiring va ratsional holga keltiring: Kvadrat_ildiz(${ichki} + ${4*a} * Kvadrat_ildiz(2)) - 2 * Kvadrat_ildiz(2) ifodaning aniq qiymatini toping.`, a: `${a}`, b: `Ildiz(${ichki})`, c: `${a} + Ildiz(2)`, r: "a" };
    } else {
        return { q: `Agar x = 5^${i+2} bo'lsa, x ning to'rtinchi darajali va uchinchi darajali murakkab zanjirli ildizlari ko'paytmasining qiymat qonuniyatini aniqlang.`, a: `5^(${(i+2)*7/24})`, b: `5^(${i+2})`, c: `5^(1/4)`, r: "a" };
    }
});

// 5. Algebraik ifodalar (Ko'phadlarni bo'lish, Bezu teoremasi, guruhlash)
testlarBazasi["Algebraik ifodalar"] = Array.from({length: 50}, (_, i) => {
    let a = i + 1;
    return { q: `P(x) = x^3 - ${a}x^2 + 5x - 6 ko'phadni (x - 2) chiziqli ko'phadga bo'lgandagi qoldiqni Bezu teoremasidan foydalanib toping.`, a: `${8 - a*4 + 10 - 6}`, b: `${8 - a*4}`, c: "0", r: "a" };
});

// 6. Qisqa ko‘paytirish formulalari (Ko'p darajali ayniyatlar, uchta had kvadrati)
testlarBazasi["Qisqa ko‘paytirish formulalari"] = Array.from({length: 50}, (_, i) => {
    let a = i + 2;
    return { q: `Agar x + 1/x = ${a} bo'lsa, x^3 + 1/x^3 ifodaning sonli qiymatini toping.`, a: `${Math.pow(a, 3) - 3 * a}`, b: `${Math.pow(a, 3)}`, c: `${Math.pow(a, 3) + 3 * a}`, r: "a" };
});

// 7. Tenglamalar (Modulli, ratsional, parametli yuqori darajali tenglamalar)
testlarBazasi["Tenglamalar"] = Array.from({length: 50}, (_, i) => {
    let a = 2 + (i % 5);
    let b = a * a + 3;
    if (i % 2 === 0) {
        return { q: `|x^2 - ${b}| = ${a*a - 1} tenglamaning barcha haqiqiy ildizlari ko'paytmasini aniqlang.`, a: `${(b - (a*a-1)) * (b + (a*a-1)) * -1}`, b: "0", c: `${b}`, r: "a" };
    } else {
        return { q: `x^4 - ${a+4}x^2 + ${a*4} = 0 bikvadrat tenglamaning barcha haqiqiy yechimlari yig'indisini toping.`, a: "0", b: `${a+4}`, c: `${Math.sqrt(a)}`, r: "a" };
    }
});

// 8. Tengsizliklar (Intervallar usuli xatolari, parametrik va maxrajli tengsizliklar)
testlarBazasi["Tengsizliklar"] = Array.from({length: 50}, (_, i) => {
    let a = i + 2;
    return { q: `((x - ${a})^2 * (x + 3)) / (x - 1) <= 0 tengsizlikning barcha butun yechimlari yig'indisini toping.`, a: `${-3 - 2 - 1 + a}`, b: `${-6}`, c: `${a}`, r: "a" };
});

// 9. Tenglamalar sistemasi (Chiziqli bo'lmagan, simmetrik gomogen sistemalar)
testlarBazasi["Tenglamalar sistemasi"] = Array.from({length: 50}, (_, i) => {
    let s = 5 + (i % 5);
    let p = 4 + (i % 3);
    return { q: `Agar { x + y = ${s}, x^2 + y^2 = ${s*s - 2*p} } bo'lsa, x^3 + y^3 ifodaning qiymatini toping.`, a: `${s * (s*s - 3*p)}`, b: `${s*s*s}`, c: `${s * p}`, r: "a" };
});

// 10. Funksiyalar (Murakkab funksiyalar tarkibi, teskari funksiya, ekstremumlar)
testlarBazasi["Funksiyalar"] = Array.from({length: 50}, (_, i) => {
    let a = i + 2;
    return { q: `f(x) = ${a}x - 3 bo'lsa, f(f(x)) murakkab funksiyaning ifodasini va x=1 dagi qiymatini toping.`, a: `${a*(a-3) - 3}`, b: `${a - 3}`, c: `${a*a}`, r: "a" };
});

// 11. Progressiyalar (Arifmetik va geometrik aralashgan qiyin masalalar)
testlarBazasi["Progressiyalar (arifmetik va geometrik)"] = Array.from({length: 50}, (_, i) => {
    let a1 = i + 1;
    return { q: `Uchta son ayirmasi d bo'lgan arifmetik progressiyani tashkil etadi. Ularning yig'indisi ${3*a1+3} ga teng. Agar ikkinchi songa 1 qo'shilsa, ular geometrik progressiyaga aylanadi. Dastlabki sonlar qonuniyatini toping.`, a: `${a1 + 1} asosli variant`, b: `Geometrik bog'liqlik mavjud emas`, c: `Nolga teng qiymat`, r: "a" };
});

// 12. Logarifmlar (Asosi o'zgaruvchi bo'lgan tengsizlik va tenglamalar)
testlarBazasi["Logarifmlar"] = Array.from({length: 50}, (_, i) => {
    let a = 2 + (i % 4);
    return { q: `log_x(${a}x + ${a*a}) = 2 tenglamaning barcha aniqlanish sohalarini hisobga olgan holda haqiqiy ildizini toping.`, a: `${a + 1}`, b: `${a}`, c: `-${a}`, r: "a" };
});

// 13. Ko‘rsatkichli tenglamalar (Asoslari ham, darajalari ham o'zgaruvchi bo'lgan holat)
testlarBazasi["Ko‘rsatkichli tenglamalar"] = Array.from({length: 50}, (_, i) => {
    let a = 2 + (i % 3);
    return { q: `Tenglamani yeching: ${a}^(x^2 - 4x) = 1 / ${Math.pow(a, 3)} ildizlari ko'paytmasini aniqlang.`, a: "3", b: "-4", c: "4", r: "a" };
});

// 14. Uchburchaklar (Sinuslar/Kosinuslar teoremasi, ichki/tashqi aylanalar radiuslari)
testlarBazasi["Uchburchaklar"] = Array.from({length: 50}, (_, i) => {
    let a = 5 + (i % 3); 
    let b = 12;
    let c = 13; 
    return { q: `Uchburchakning tomonlari ${a} sm, ${b} sm va ${c} sm ga teng. Ushbu uchburchakka tashqi chizilgan aylana radiusini (R) sinuslar va yuzalar teoremasi yordamida hisoblang.`, a: `R = abc / 4S formulali aniq javob`, b: `${c / 2} sm`, c: `${a + b - c} sm`, r: "a" };
});

// 15. To‘g‘ri to‘rtburchak, kvadrat kub (Fazoviy geometriya, kub kesimlari, yuzalar nisbati)
testlarBazasi["To‘g‘ri to‘rtburchak, kvadrat kub"] = Array.from({length: 50}, (_, i) => {
    let qirra = 2 + (i % 5);
    return { q: `Qirrasi ${qirra} sm bo'lgan kubning barcha diagonallari kesishgan markaziy nuqtasidan uning istalgan uchigacha bo'lgan masofani fazoviy uolchovda aniqlang.`, a: `(${qirra} * Ildiz(3)) / 2`, b: `${qirra} * Ildiz(3)`, c: `${qirra} / 2`, r: "a" };
});


// Variantlarni avtomatik va algoritmik ravishda chalkashtirish funksiyasi
Object.keys(testlarBazasi).forEach(mavzu => {
    testlarBazasi[mavzu].forEach(test => {
        let variantlar = [
            { matn: test.a, kalit: "a" },
            { matn: test.b, kalit: "b" },
            { matn: test.c, kalit: "c" }
        ];
        for (let i = variantlar.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [variantlar[i], variantlar[j]] = [variantlar[j], variantlar[i]];
        }
        test.a = variantlar[0].matn;
        test.b = variantlar[1].matn;
        test.c = variantlar[2].matn;
        if (variantlar[0].kalit === "a") test.r = "a";
        else if (variantlar[1].kalit === "a") test.r = "b";
        else test.r = "c";
    });
});