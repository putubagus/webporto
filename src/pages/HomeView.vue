<template>
    <!-- Hero Section -->
    <section id="hero">
      <div class="container">
        <div class="main-container">
          <div class="hero-left">
            <h3 class="pre-title">Introduction</h3>
            <p>
              Welcome to Bagus Barata portfolio website. You can see all of my
              digital portfolio in this page, hope you'll find something
              interesting. Have a great day!
            </p>
          </div>
          <div class="hero-right">
            <h1 class="pre-title">Portfolio's Website</h1>
            <p>Website design, UI & UX, Mobile apps, etc</p>
          </div>
        </div>
      </div>
    </section>

    <section class="full-image">
      <div class="container">
        <img src="/navbar.jpg" alt="Hero Image" />  
      </div>
    </section>
   


    <!-- About Section -->
    <section id="about">
      <div class="container">
        <div class="main-container aboutme-container">
          <div class="aboutme-photo">
            <img class="aboutme-image" src="/profil.jpeg" alt="My Photo" />
          </div>
          <div class="aboutme-text">
            <h3 class="pre-title">About Me</h3>
            <h2>
              Hi, I'm Bagus.<br />
              Undergraduate Student at<br />
              University of Airlangga
            </h2>
            <p>
              An active undergraduate student in Information Systems student at Universitas Airlangga with <br>
              a high interest in leadership and communication. Experienced in organizational activities and <br>
              skilled in UI/UX design, web development, and data analysis. Eager to grow professionally <br> 
              and contribute effectively to any team or project
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- garis pembatas -->
        <div class="container">
            <div class="section-divider1"></div>
        </div>

    <!-- Projects Section -->
    <section id="projects">
      <div class="container">
        <!-- Judul "Project" di tengah atas -->
        <h3 class="project-title">Project</h3>

        <!-- Kontainer semua kartu -->
        <div class="project-section">
          <div class="project-card">
            <h3>UI & UX</h3>
            <p>Example project description</p>
            <img src="/uxui.jpg" alt="UI & UX" />
            <router-link
              to="/hello"
              class="feature-link"
              >
            </router-link>
          </div>

          <div class="project-card">
            <h3>Web Design</h3>
            <p>Example project description</p>
            <img src="/web.jpg" alt="Web Design" />
            <router-link
              to="/web"
              class="feature-link"
              >
            </router-link>
          </div>

          <div class="project-card">
            <h3>Mobile Apps</h3>
            <p>Example project description</p>
            <img src="/mobile.jpg" alt="Mobile">
          </div>

          <div class="project-card">
            <h3>Laravel</h3>
            <p>Example project description</p>
            <img src="/laravel,.jpg" alt="Laravel">
          </div>
        </div>
      </div>
    </section>

    <!-- garis pembatas -->
        <div class="container">
            <div class="section-divider2"></div>
        </div>

    <!-- Skills Section -->
    <section id="skills">
      <div class="container">
        <h3 class="skills-title">Skills</h3>
        <div class="skills-section">

          <!-- Tambahkan pembungkus untuk teks dan box -->
          <div class="skills-content">
            <div class="skills-box-wrapper">
              
              <div class="wave-box1">
                <p>
                  01 Figma<br>
                  02 Android Studio<br>
                  03 VSCode<br>
                </p>
                <h3>Tools</h3>
              </div>

              <div class="wave-box2">
                <p>
                  01 HTML<br>
                  02 CSS<br>
                  03 Python<br>
                  04 JavaScript<br>
                  05 Dart<br>
                </p>
                <h3>Languages</h3>
              </div>

              <div class="wave-box3">
                <p>
                  01 React<br>
                  02 Flutter<br>
                  03 Tailwind<br>
                  04 Laravel<br>
                </p>
                <h3>Frameworks</h3>
              </div>

              <div class="wave-box4">
                <p>
                  01 Git<br>
                  02 Aws Cloud<br>
                </p>
                <h3>Controlsystem</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- garis pembatas -->
        <div class="container">
            <div class="section-divider2"></div>
        </div>

    <!-- Contact Section -->
    <section id="contact">
      <div class="container">
          <div class="contact-section">
            <div class="contact-text">
              <h3 class="contact-title">Contact</h3>
                <p>Get in touch with me for any <br>
                    enquiries and question
                </p>
            </div>


          <div class="contact-box-wrapper">
            <div class="position1">
              <h3>Email</h3>
              <p>
                bagusaloha@gmail.com<br>
                putu.bagus.barata-2022@fst.unair.ac.id
              </p>
            </div>
            
            <div class="position2">
              <h3>Phone</h3>
              <p>
                (+62) 812-174-652-03
              </p>
            </div>

            <div class="position3">
              <h3>Social Media</h3>
              <p>
                Linkedin<br>
                Instagram<br>
                Tiktok<br>
                Twitter<br>
              </p>
            </div>

            <div class="position4">
              <h3>Address</h3>
              <p>
                Taman Aloha Blok C4/9, <br>
                Sidoarjo, East Java
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
export default {
  name: "HomeView",
};
</script>

<style>

html {
  scroll-behavior: smooth;
}

.full-image img {
  display: block;         /* ubah dari inline jadi block */
  margin: 0 auto;         /* auto margin supaya center */
  max-width: 100%;        /* biar tidak lebih lebar dari container */
  height: auto;           /* biar proporsional */
}


.nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: white;   /* supaya tidak transparan */
  z-index: 1000;       /* biar tidak ketimpa elemen lain */
}

.logo {
  padding-left: 30px;
}


.container {
  max-width: 1500px;
  margin: 0 auto;
  box-sizing: border-box;
}

body {
  margin: 0;
  overflow-x: hidden;
  padding-top: 120px; /* sesuaikan tinggi header */
}



/* Reset & global styles (css untuk font)*/
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;  
}

h1, h2, h3, h4, h5, h6, strong {
    color: black;
}

h1 {
    padding-right: 30px;
    font-size: 48px; /* contoh ukuran */
}

p {
    padding-right: 100px;
    font-size: 12px;
    line-height: 16px;
}

p, span, label, input, textarea, li {
    color: black;
}

a {
    text-decoration: none;
}


/* Main container */
.main-container {
    width: 1200px;
    margin: 0 auto;
}

@media screen and (max-width: 1200px) {
    .main-container {
        width: 90%;
    }
}

/* Header: logo dan nav menu */
.nav {
    display: flex;
    justify-content: space-between;
    padding: 2rem 0;
}

.logo {
    display: flex;
    align-items: center;
    font-weight: 700;
    font-size: 40px;
}

.logo a {
    color: black;
}

nav ul {
    list-style: none;
    display: flex;
    gap: 3rem;
    padding-right: 40px;
    font-weight:500;
}

nav ul li {
    display: flex;
    align-items: center;
}

nav ul li a {
    color: black;
}


/* Hero section – bisa ditambah jika ada di file terpisah nanti */
#hero .main-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4rem 0;
}

.hero-left {
    max-width: 600px;
}

.hero-name span {
    color: #007BFF; /* contoh warna biru */
}


/*gambar header orang minum*/

.full-image {
  width: 100%;
  overflow: hidden;
}

.header-image {
  width: 100%;
  height: 500px; /* atau yang kamu inginkan */
  object-fit: cover;
  display: block;
}


/* main content */

/* sectin pertama */
#aboutme {
  padding: 50px 0;
  background-color: white;
}

.aboutme-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px; /* Jarak antar teks dan gambar */
  flex-wrap: wrap; /* agar responsif di layar kecil */
}

.aboutme-text {
  flex: 1;
  min-width: 250px;
}


.aboutme-text h3 {
  font-size: 18px;
  margin-bottom: 90px;
  margin-top: 40px;
}

.aboutme-text h2 {
  font-size: 40px;
  line-height: 1.4;
  font-weight: 500;
}

.aboutme-text p {
  font-size: 12px;
  line-height: 1.4;
  margin-top: 10px;
}

.aboutme-photo {
  flex: 0 0 500px; /* lebar tetap untuk gambar */
  text-align: center;
  padding-left: 50px;
  padding-top: 110px;
}
.aboutme-image {
  width: 300px;
  height: 300px;
  object-fit: cover;
  border-radius: 50%;
  margin-top: 50px;
}


/* pembatas */
.section-divider1 {
  width: 100%;
  height: 2px;
  background-color: #bababa;
  margin-top: 70px ;
  margin-bottom: 80px;
}


/* section ke dua  */



/* Judul "Project" di tengah atas */
.project-title {
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  padding-bottom: 100px;
}


/* Container untuk semua kartu */
.project-section {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px;
}


/* Kartu proyek */
.project-card {
  background-color: white;
  border-radius: 10px;
  padding: 1px;
  width: 250px;
  height: auto;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 0px;
  text-align: left;
}

.project-card h3{
  padding-bottom: 15px;
  font-size: 18px;
  font-weight: 500;
}

.project-card p {
  padding-bottom: 20px;
  width: 350px;
}

.project-card img {
  width: 100%;
  height: 250px;
  border-radius: 8px;
  object-fit: cover;
}

.project-card a {
  display: block;
  color: inherit;
  text-decoration: none;
}

.project-card img {
  cursor: pointer;
}

.project-card:hover {
  transform: scale(1.03);
  transition: 0.3s;
}




/* pembatas */
.section-divider2 {
  width: 100%;
  height: 2px;
  background-color: #bababa;
  margin-top: 90px ;
  margin-bottom: 80px;
}


/* section ke 3  */

.skills-section {
  display: flex;
  align-items: flex-start;
  gap: 40px; /* jarak antara teks dan kotak */
  max-width: 1200px;
  margin: 0 auto; 
}

.skills-title {
  text-align: center;
  min-width: 120px; /* agar tidak terlalu kecil */
  padding-bottom: 60px;
}

.skills-content h2{
  font-weight:700;
  font-size: 30px;
  padding-left: 15px;
  padding-bottom: 70px;
}


.skills-box-wrapper {
  padding-left: 10px;
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 2 kolom */
  gap: 5px;
  
}

.wave-box1 {
  color: #a2e846;
  padding: 24px;
  height: 250px;
  font-family: sans-serif;
  padding-top: 10px;
  padding-bottom: 20px;
  background-color: #dedbd5;
  border-radius: 15px;
}

.wave-box1 h3{
  color: #000000;
  font-size: 15px;
  padding-top: 55px;
  padding-bottom: 20px;
}

.wave-box1 p{
  padding-top: 60px;
  color: #000000;
  font-family: 'Jost', sans-serif;
  font-size: 18px;
  font-weight:500;
  line-height:1.6cap;
  white-space: nowrap;         /* jangan pernah turun baris */
}

.wave-box2 {
  color: #48aa0f;
  padding: 24px;
  height: 250px;
  background-color: #a8a8a8;
  border-radius: 15px;
}

.wave-box2 h3{
  color: rgb(0, 0, 0);
  font-size: 15px;
  padding-top: 30px;
  padding-bottom: 20px;
}

.wave-box2 p{
  padding-top: 40px;
  font-weight:500;
  font-family: 'Jost', sans-serif;
  font-size: 18px;
  color: rgb(0, 0, 0);
  line-height:1.7cap; 
}


.wave-box3 {
  color: #111;
  padding: 24px;
  height: 250px;
  font-family: sans-serif;
  padding-top: 10px;
  padding-bottom: 20px;
  background-color: #e9ef78;
  border-radius: 15px;
}

.wave-box3 h3{
  font-size: 15px;
  padding-top: 40px;
  padding-bottom: 20px;
  color: #000000;
}

.wave-box3 p{
  font-family: 'Jost', sans-serif;
  padding-top: 50px;
  padding-bottom: 30px;
  font-size: 18px;
  font-weight:500;
  line-height:1.5cap
}

.wave-box4 {
  color: #111;
  padding: 24px;
  height: 250px;
  font-family: sans-serif;
  background-color: #000000;
  border-radius: 15px;
}

.wave-box4 h3{
  font-size: 15px;
  padding-top: 70px;
  padding-bottom: 20px;
  color: #ececec;
}

.wave-box4 p{
  font-family: 'Jost', sans-serif;
  font-weight:500;
  padding-top: 35px;
  padding-bottom: 40px;
  font-size: 18px;
  color: #ffffff;
  line-height:1.5cap
}


/* section ke 4  */


.contact-section {
  display: flex;
  align-items: flex-start;
  gap: 10px; /* jarak antara teks dan kotak */
  max-width: 1200px;
  margin: 0 auto; 
}

.contact-text {
  font-size: 20px;
  padding-top: 10px;
  padding-left: 10px;
}

.contact-text p{
  white-space: nowrap;         /* jangan pernah turun baris */
}

.contact-title {
  text-align: left;
  padding-bottom: 20px;
}


.contact-box-wrapper {
  padding-left: 40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 2 kolom */
}

.position1 {
  color: #a2e846;
  height: 250px;
  background-color: #c9e5b7;
  border-radius: 15px;
  width: 250px;         /* samakan dengan kotak lain */
  max-width: 250px;     /* biar tidak melebar */
  background: #ffffff;  /* contoh warna kotak */
  padding: 10px;
  padding-left: 20px;
}

.position1 h3{
  color: #000000;
  font-size: 20px;
  padding-bottom: 20px;
  max-width:max-content;
}

.position1 p{
  color: #000000;
  line-height:2cap;
  white-space: nowrap;         /* jangan pernah turun baris */
}

.position2 {
  color: #48aa0f;
  width: 150px; 
  padding: 10px;
  padding-left: 40px;
  height: 250px;
  background-color: #ffffff;
  border-radius: 15px;
}

.position2 h3{
  color: rgb(0, 0, 0);
  font-size: 20px;
  padding-bottom: 20px;
}

.position2 p{
  color: rgb(0, 0, 0);
  line-height:1.7cap;
  white-space: nowrap;         /* jangan pernah turun baris */
  
}


.position3 {
  color: #111;
  padding: 10px;
  width: 200px; 
  height: 250px;
  padding-top: 10px;
  padding-bottom: 20px;
  padding-left: 40px;
  background-color: #ffffff;
  border-radius: 15px;
}

.position3 h3{
  font-size: 20px;
  padding-bottom: 20px;
  color: #000000;
}

.position3 p{
  padding-bottom: 30px;
  line-height:2cap
}

.position4 {
  color: #111;
  padding: 10px;
  width: 200px; 
  height: 250px;
  padding-left: 40px;
  padding-top: 10px;
  padding-bottom: 20px;
  background-color: #ffffff;
  border-radius: 15px;
}

.position4 h3{
  font-size: 20px;
  padding-bottom: 20px;
  color: #000000;
}

.position4 p{
  white-space: nowrap;         /* jangan pernah turun baris */
  padding-bottom: 30px;
  line-height:1.5cap
  
}


</style>
