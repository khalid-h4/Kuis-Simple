function cekJawaban() {
    let skor = 0;

    const jawabanBenar = {
        q1: "a",
        q2: "c",
        q3: "b",
        q4: "b",
        q5: "c"
    };

    for (let key in jawabanBenar) {
        const pilihan = document.querySelector(`input[name="${key}"]:checked`);
        if (pilihan && pilihan.value === jawabanBenar[key]) {
            skor++;
        }
    }

    document.getElementById("hasil").innerText =
        "Skor Anda: " + skor + " dari 5";
}

function resetKuis() {
    document.getElementById("quizForm").reset();
    document.getElementById("hasil").innerText = "";
}
