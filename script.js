// --- 1. BANK SOAL (MOCK API DATA) ---
const questionBank = [
    { q: "Siapa penjahit bendera Sang Saka Merah Putih?", opts: ["Megawati", "Fatmawati", "Kartini", "Cut Nyak Dien"], a: "Fatmawati" },
    { q: "Dimana teks proklamasi dibacakan?", opts: ["Monas", "Gedung Sate", "Jl. Pegangsaan Timur 56", "Istana Bogor"], a: "Jl. Pegangsaan Timur 56" },
    { q: "Kerajaan Islam pertama di Indonesia adalah?", opts: ["Demak", "Mataram", "Samudera Pasai", "Banten"], a: "Samudera Pasai" },
    { q: "Siapa pencipta lagu Indonesia Raya?", opts: ["W.R. Supratman", "Ibu Sud", "Ismail Marzuki", "Kusbini"], a: "W.R. Supratman" },
    { q: "Tahun berapa Indonesia merdeka?", opts: ["1944", "1945", "1946", "1998"], a: "1945" },
    { q: "Semboyan Bhinneka Tunggal Ika diambil dari kitab?", opts: ["Sutasoma", "Negarakertagama", "Arjuna Wiwaha", "Ramayana"], a: "Sutasoma" },
    { q: "Siapa nama pahlawan dari Maluku yang memegang parang?", opts: ["Pattimura", "Hasanuddin", "Antasari", "Teuku Umar"], a: "Pattimura" },
    { q: "Apa nama dasar negara Indonesia?", opts: ["UUD 1945", "Pancasila", "Tap MPR", "Bhinneka Tunggal Ika"], a: "Pancasila" },
    { q: "Hewan endemik asli Papua adalah?", opts: ["Komodo", "Cendrawasih", "Anoa", "Orangutan"], a: "Cendrawasih" },
    { q: "Siapa Presiden ke-3 RI?", opts: ["Soekarno", "Soeharto", "B.J. Habibie", "Abdurrahman Wahid"], a: "B.J. Habibie" },
    { q: "Apa mata uang Indonesia?", opts: ["Ringgit", "Rupiah", "Rupee", "Real"], a: "Rupiah" },
    { q: "Gunung tertinggi di Indonesia adalah?", opts: ["Semeru", "Kerinci", "Rinjani", "Puncak Jaya"], a: "Puncak Jaya" },
    { q: "Candi Borobudur terletak di provinsi?", opts: ["Jawa Timur", "Jawa Tengah", "DI Yogyakarta", "Bali"], a: "Jawa Tengah" },
    { q: "Siapa julukan 'Bapak Pendidikan Nasional'?", opts: ["Ki Hajar Dewantara", "Moh. Hatta", "Soedirman", "Douwes Dekker"], a: "Ki Hajar Dewantara" },
    { q: "Alat musik Angklung berasal dari?", opts: ["Jawa Tengah", "Jawa Barat", "DKI Jakarta", "Banten"], a: "Jawa Barat" },
    { q: "Danau terbesar di Indonesia adalah?", opts: ["Danau Toba", "Danau Singkarak", "Danau Poso", "Danau Sentani"], a: "Danau Toba" },
    { q: "Peristiwa Rengasdengklok terjadi pada tanggal?", opts: ["15 Agustus", "16 Agustus", "17 Agustus", "18 Agustus"], a: "16 Agustus" },
    { q: "Makanan khas Palembang yang terbuat dari ikan adalah?", opts: ["Gudeg", "Pempek", "Rendang", "Sate lilit"], a: "Pempek" },
    { q: "Sila ke-3 Pancasila berbunyi?", opts: ["Ketuhanan Yang Maha Esa", "Persatuan Indonesia", "Keadilan Sosial", "Kemanusiaan yang adil"], a: "Persatuan Indonesia" },
    { q: "Ibukota provinsi Bali adalah?", opts: ["Gianyar", "Kuta", "Denpasar", "Singaraja"], a: "Denpasar" },
    { q: "Siapa Wakil Presiden pertama RI?", opts: ["Moh. Hatta", "Adam Malik", "Sultan Hamengkubuwono IX", "Sudharmono"], a: "Moh. Hatta" },
    { q: "Tari Kecak berasal dari?", opts: ["Jawa", "Bali", "Sumatera", "Kalimantan"], a: "Bali" },
    { q: "Berapa jumlah bulu pada leher burung Garuda Pancasila?", opts: ["17", "8", "19", "45"], a: "45" },
    { q: "Apa warna bendera Indonesia?", opts: ["Merah Putih Hitam", "Putih Merah", "Merah Putih", "Biru Putih"], a: "Merah Putih" },
    { q: "Lagu 'Ampar-Ampar Pisang' berasal dari?", opts: ["Sumatera Barat", "Jawa Timur", "Kalimantan Selatan", "Sulawesi Selatan"], a: "Kalimantan Selatan" }
];

// --- 2. STATE & VARIABEL ---
let quizData = [];
let currentQ = 0;
let correctAns = 0;
let wrongAns = 0;

const screens = {
    intro: document.getElementById('intro-screen'),
    loading: document.getElementById('loading-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

// Variabel Audio
const audioCorrect = document.getElementById('audio-correct');
const audioWrong = document.getElementById('audio-wrong');
const audioComplete = document.getElementById('audio-complete');

// --- 3. FUNGSI PINDAH LAYAR (DENGAN ANIMASI) ---
function switchScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        void screen.offsetWidth; // Hack DOM Reflow untuk re-trigger animasi CSS
    });
    screens[screenName].classList.add('active');
}

// --- 4. MOCK API FETCHING ---
async function fetchQuestionsFromAPI() {
    switchScreen('loading');
    
    // Simulasi delay jaringan (1.5 detik)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Acak bank soal dan ambil 20 saja
    const shuffled = questionBank.sort(() => 0.5 - Math.random());
    quizData = shuffled.slice(0, 20); 
    
    // Acak pilihan ganda
    quizData.forEach(item => {
        item.opts = item.opts.sort(() => 0.5 - Math.random());
    });

    startQuiz();
}

// --- 5. LOGIKA KUIS ---
function startQuiz() {
    currentQ = 0;
    correctAns = 0;
    wrongAns = 0;
    switchScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    const qData = quizData[currentQ];
    document.getElementById('question-counter').innerText = `Soal ${currentQ + 1}/20`;
    document.getElementById('question-text').innerText = qData.q;
    
    // 👇 TAMBAHKAN RUMUS PROGRES BAR INI 👇
    const progressPercentage = ((currentQ + 1) / quizData.length) * 100;
    document.getElementById('progress-bar-fill').style.width = `${progressPercentage}%`;
    // -------------------------------------

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = ''; 

    qData.opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.style.animation = `fadeInBounce 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards`;
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(btn, opt, qData.a);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedBtn, selectedText, correctText) {
    const allBtns = document.querySelectorAll('.option-btn');
    
    // Matikan klik sementara biar user gak spam klik
    allBtns.forEach(btn => btn.style.pointerEvents = 'none');

    // Cek Jawaban dan Putar Audio
    if (selectedText === correctText) {
        selectedBtn.classList.add('correct-anim');
        correctAns++;
        
        // Putar suara benar
        if(audioCorrect) {
            audioCorrect.currentTime = 0;
            audioCorrect.play();
        }
    } else {
        selectedBtn.classList.add('wrong-anim');
        wrongAns++;
        
        // Putar suara salah
        if(audioWrong) {
            audioWrong.currentTime = 0;
            audioWrong.play();
        }
        
        // Kasih tau mana jawaban yang bener
        allBtns.forEach(btn => {
            if (btn.innerText === correctText) {
                btn.style.backgroundColor = "#2a9d8f";
                btn.style.color = "white";
                btn.style.border = "none";
            }
        });
    }

    // Delay 1.2 detik sebelum pindah soal
    setTimeout(() => {
        currentQ++;
        if (currentQ < quizData.length) {
            document.getElementById('quiz-screen').classList.remove('active');
            void document.getElementById('quiz-screen').offsetWidth;
            document.getElementById('quiz-screen').classList.add('active');
            loadQuestion();
        } else {
            showResult();
        }
    }, 1200);
}

// --- 6. LOGIKA HASIL & ROASTING ---
function showResult() {
    switchScreen('result');

    if (audioComplete) {
        audioComplete.currentTime = 0;
        audioComplete.play();
    }
    
    const totalQuestions = quizData.length;
    const score = (correctAns / totalQuestions) * 100;
    
    document.getElementById('final-score').innerText = score;
    document.getElementById('correct-count').innerText = correctAns;
    document.getElementById('wrong-count').innerText = wrongAns;
    document.getElementById('wni-percentage').innerText = score;

    const roastEl = document.getElementById('sarcastic-comment');
    if (score >= 0 && score <= 30) {
        roastEl.innerText = '"Cabut ke negara lain aja sono, di sini bukan tempat lo. KTP lo mending dibakar aja jadi abu."';
    } else if (score > 30 && score <= 60) {
        roastEl.innerText = '"KTP doang WNI, giliran ditanya sejarah plonga-plongo. Minimal baca Wikipedia lah sebelum nongkrong."';
    } else if (score > 60 && score <= 85) {
        roastEl.innerText = '"Lumayan lah, seenggaknya lo tau lagu Indonesia Raya. Masih pantes lu makan nasi padang hari ini."';
    } else {
        roastEl.innerText = '"Fix lo titisan pahlawan. Kapan nyalonin jadi RT? Hapal bener sampe ke akar-akarnya."';
    }
}

// --- 7. EVENT LISTENERS & INISIALISASI ---
document.getElementById('start-btn').addEventListener('click', fetchQuestionsFromAPI);
document.getElementById('restart-btn').addEventListener('click', () => switchScreen('intro'));

// Panggil layar intro saat web pertama kali dibuka
switchScreen('intro');