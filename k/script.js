// 1. تأثير القلوب المتطايرة الوردي
function createHeart() {
  const container = document.getElementById('heartsContainer');
  if(!container) return;
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '💖';
  
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 2 + 3 + 's'; 
  heart.style.fontSize = Math.random() * 20 + 12 + 'px'; 
  
  container.appendChild(heart);
  setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(createHeart, 400);

// 2. التحقق من كلمة السر (بحبك)
function unlock() {
  let password = document.getElementById("pass").value.trim();

  if(password === "بحبك") {
    // إخفاء كارت القفل
    document.getElementById("lockCard").style.display = "none";
    
    // إظهار المحتوى
    let content = document.getElementById("content");
    content.classList.remove("hidden");
    
    // تشغيل الأغنية الـ mp4 تلقائياً
    let music = document.getElementById("bgMusic");
    music.play().catch(e => console.log("المتصفح ينتظر التفاعل"));
    
    // تشغيل العداد والـ Slider
    startCounter();
    startSlider();
  } else {
    alert("كلمة السر غلط.. ركّز يا حيوان! 🙄🤦‍♀️");
  }
}

// 3. عداد الأيام التلقائي (من يوم 10 نوفمبر 2024)
function startCounter() {
  const startDate = new Date(2024, 10, 10); 

  setInterval(() => {
    const now = new Date();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("timer").innerHTML = `${days} يوم و ${hours} ساعة و ${minutes} دقيقة و ${seconds} ثانية`;
  }, 1000);
}

// 4. شريط الصور المتقلب تلقائياً (بيعد الصور لوحده ويقلب كل 3 ثواني)
function startSlider() {
  const slides = document.querySelectorAll('.slide');
  if(slides.length === 0) return;
  let currentSlide = 0;

  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 3000);
}