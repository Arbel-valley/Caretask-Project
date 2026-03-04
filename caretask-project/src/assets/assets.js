import appointment_img from "./appointment_img.png";
import header_img from "./header_img.png";
import group_profiles from "./group_profiles.png";
import profile_pic from "./profile_pic.png";
import contact_image from "./contact_image.png";
import about_image from "./about_image.png";
import logo from "./logo.jpg";
import dropdown_icon from "./dropdown_icon.svg";
import menu_icon from "./menu_icon.svg";
import cross_icon from "./cross_icon.png";
import chats_icon from "./chats_icon.svg";
import verified_icon from "./verified_icon.svg";
import arrow_icon from "./arrow_icon.svg";
import info_icon from "./info_icon.svg";
import upload_icon from "./upload_icon.png";
import stripe_logo from "./stripe_logo.png";
import razorpay_logo from "./razorpay_logo.png";
import doc1 from "./doc1.png";
import doc2 from "./doc2.png";
import doc3 from "./doc3.png";
import doc4 from "./doc4.png";
import doc5 from "./doc5.png";
import doc6 from "./doc6.png";
import doc7 from "./doc7.png";
import doc8 from "./doc8.png";
import doc9 from "./doc9.png";
import doc10 from "./doc10.png";
import doc11 from "./doc11.png";
import doc12 from "./doc12.png";
import doc13 from "./doc13.png";
import doc14 from "./doc14.png";
import doc15 from "./doc15.png";
import Plumber from "./Plumber.svg";
import Handyman from "./Handyman.svg";
import Cleaning_Service from "./Cleaning_Service.svg";
import Hairstylist from "./Hairstylist.svg";
import Makeup_Artist from "./Makeup_Artist.svg";
import Programming_Private_Tutor from "./Programming_Private_Tutor.svg";

export const assets = {
  appointment_img,
  header_img,
  group_profiles,
  logo,
  chats_icon,
  verified_icon,
  info_icon,
  profile_pic,
  arrow_icon,
  contact_image,
  about_image,
  menu_icon,
  cross_icon,
  dropdown_icon,
  upload_icon,
  stripe_logo,
  razorpay_logo,
};

export const specialityData = [
  {
    speciality: "Cleaning Service",
    image: Cleaning_Service,
  },
  {
    speciality: "Hairtylist",
    image: Hairstylist,
  },
  {
    speciality: "Plumber",
    image: Plumber,
  },
  {
    speciality: "Programming Private Tutor",
    image: Programming_Private_Tutor,
  },
  {
    speciality: "Makeup Artist",
    image: Makeup_Artist,
  },
  {
    speciality: "Handyman",
    image: Handyman,
  },
];

export const worker = [
  {
    _id: "doc1",
    name: "Budi Santoso",
    image: doc1,
    speciality: "Cleaning Service",
    degree: "SMA/SMK Sederajat",
    experience: "2 Years",
    about:
      "Saya memiliki pengalaman bersih-bersih selama 2 tahun dan memiliki intergritas tinggi dalam pekerjaan saya serta jujur dalam bekerja.",
    fees: 100000,
    address: {
      line1: "Jl. Taman Palem Mutiara, Cengkareng Timur",
      line2:
        "Kecamatan Cengkareng, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11730",
    },
  },
  {
    _id: "doc2",
    name: "Rani Amelia",
    image: doc2,
    speciality: "Hairstylist",
    degree: "SMK Tata Kecantikan",
    experience: "3 Years",
    about:
      "Saya adalah hairstylist profesional dengan pengalaman dalam teknik potong, styling, dan pewarnaan rambut untuk berbagai jenis dan karakter wajah.",
    fees: 500000,
    address: {
      line1: "Jl. KH. Hasyim Ashari No.29 - 31, Petojo Utara",
      line2:
        "Kecamatan Gambir, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10130",
    },
  },
  {
    _id: "doc3",
    name: "Slamet Riyadi",
    image: doc3,
    speciality: "Plumber",
    degree: "SMA/SMK Sederajat",
    experience: "1 Years",
    about:
      "Sebagai tukang ledeng, saya terbiasa menangani kebocoran pipa, kerusakan kran, dan penyumbatan saluran air dengan alat kerja yang aman dan efisien.",
    fees: 300000,
    address: {
      line1: "Jl. Pahlawan Revolusi No.51, Pd. Bambu, Kec. Duren Sawit",
      line2: "Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13430",
    },
  },
  {
    _id: "doc4",
    name: "Dennis Ritchie",
    image: doc4,
    speciality: "Programming Private Tutor",
    degree: "Ph.D. Computer Science, Harvard University",
    experience: "6 Years",
    about:
      "Dengan latar belakang pendidikan IT, saya mengajar bahasa seperti Python, JavaScript, dan C++ secara sistematis dan mudah dipahami.",
    fees: 5000000,
    address: {
      line1: "Jl. Boulevard Bar. Raya No.12, RT.18/RW.19, Klp. Gading Bar.",
      line2: "Kec. Klp. Gading, Jkt Utara, Daerah Khusus Ibukota Jakarta 14240",
    },
  },
  {
    _id: "doc5",
    name: "Rini Anggraeni",
    image: doc5,
    speciality: "Makeup Artist",
    degree: "SMA/SMK Sederajat",
    experience: "1 Years",
    about:
      "Terlatih secara profesional, saya memahami berbagai teknik rias wajah sesuai bentuk muka, warna kulit, dan karakteristik acara.",
    fees: 500000,
    address: {
      line1: "Jl. Raya Pos Pengumben, RT.2/RW.8, Sukabumi Sel.",
      line2:
        "Kec. Kb. Jeruk, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11560",
    },
  },
  {
    _id: "doc6",
    name: "Dewi Kartika Sari",
    image: doc6,
    speciality: "Makeup Artist",
    degree: "D3 Tata Rias, Universitas Negeri Jakarta ",
    experience: "4 Years",
    about:
      "Saya selalu menjaga kebersihan alat makeup dan hanya menggunakan produk yang aman dan cocok untuk berbagai jenis kulit.",
    fees: 1000000,
    address: {
      line1: "Jl. Mangga 2 No.8, RT.8/RW.8, Duri Kepa",
      line2:
        "Kec. Kb. Jeruk, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11510",
    },
  },
  {
    _id: "doc7",
    name: "Dewi Lestari",
    image: doc7,
    speciality: "Cleaning Service",
    degree: "SMA/SMK Sederajat",
    experience: "1 Years",
    about:
      "Punya keinginan kuat untuk membersihkan semua debu dan kotoran! Apapun pekerjaannya, Dewi Solusinya.",
    fees: 50000,
    address: {
      line1: "Jl. Pantai Indah Kapuk No.2",
      line2: "Daerah Khusus Ibukota Jakarta 11510",
    },
  },
  {
    _id: "doc8",
    name: "Indah Wulandari",
    image: doc8,
    speciality: "Hairstylist",
    degree: "SMA Sederajat, International Beauty School",
    experience: "4 Years",
    about:
      "Sebagai hairstylist, saya selalu berusaha memberikan pengalaman menyenangkan dan hasil rambut yang membangkitkan kepercayaan diri klien.",
    fees: 700000,
    address: {
      line1: "Jl. Lap. Banteng Selatan No.1, Ps. Baru",
      line2:
        "Kecamatan Sawah Besar, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10710",
    },
  },
  {
    _id: "doc9",
    name: "Andi Gunawan",
    image: doc9,
    speciality: "Plumber",
    degree: "SMA/SMK Sederajat",
    experience: "4 Years",
    about:
      "Terlatih dalam pengecekan tekanan air dan sistem perpipaan, saya dapat memberikan solusi jangka panjang atas masalah saluran air di rumah Anda.",
    fees: 400000,
    address: {
      line1: "Jl. Prapanca Raya No.103, Cipete Utara",
      line2: "Kec. Kby. Baru, DKI Jakarta, Daerah Khusus Ibukota Jakarta 12150",
    },
  },
  {
    _id: "doc10",
    name: "Samuel L Gosling",
    image: doc10,
    speciality: "Programming Private Tutor",
    degree: "M.Sc. Computer Science, University of Helsinki (Finlandia)",
    experience: "4 Years",
    about:
      "Saya menyesuaikan metode belajar berdasarkan kemampuan siswa agar materi seperti algoritma, OOP, dan struktur data dapat dikuasai secara bertahap.",
    fees: 3000000,
    address: {
      line1: "Jl. Asia Afrika No.Lot 19, Gelora, Kecamatan Tanah Abang",
      line2: "Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10270",
    },
  },
  {
    _id: "doc11",
    name: "Melati Putri",
    image: doc11,
    speciality: "Makeup Artist",
    degree: "SMK Tata Kecantikan",
    experience: "2 Years",
    about:
      "Saya menyediakan layanan konsultasi gaya rias yang sesuai dengan kepribadian klien agar tampil percaya diri dan menawan.",
    fees: 450000,
    address: {
      line1: "Jl. Pancoran, RT.2/RW.1, Glodok",
      line2:
        "Kec. Taman Sari, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11120",
    },
  },
  {
    _id: "doc12",
    name: "Adinda Rahma",
    image: doc12,
    speciality: "Makeup Artist",
    degree: "c",
    experience: "1 Years",
    about:
      "Saya menguasai teknik shading, contouring, dan pengaplikasian base makeup yang tepat agar hasil rias terlihat halus dan tahan lama.",
    fees: 200000,
    address: {
      line1: "Jl. Kartini II No.34B, RT.6/RW.5, Ps. Baru",
      line2:
        "Kecamatan Sawah Besar, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10710",
    },
  },
  {
    _id: "doc13",
    name: "Agus Supriyanto",
    image: doc13,
    speciality: "Cleaning Service",
    degree: "SD atau sederajat",
    experience: "7 Years",
    about:
      "Halo nama saya Agus, saya memiliki banyak pengalaman mengenai bersih-bersih semua hal.",
    fees: 75000,
    address: {
      line1: "Jl. Melawai 5, RT.3/RW.1, Melawai",
      line2:
        "Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12160",
    },
  },
  {
    _id: "doc14",
    name: "Sintya Natalia",
    image: doc14,
    speciality: "Hairstylist",
    degree: "SMA/SMK Sederajat",
    experience: "11 Years",
    about:
      "Dengan pelatihan dari akademi kecantikan ternama, saya memiliki standar tinggi dalam kebersihan alat dan layanan pelanggan.",
    fees: 900000,
    address: {
      line1:
        "Jl. Cipinang Muara Raya Ruko No.74 B & C, RT.006/RW.3, Cipinang Muara",
      line2:
        "Kecamatan Jatinegara, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13420",
    },
  },
  {
    _id: "doc15",
    name: "Darto Prakoso",
    image: doc15,
    speciality: "Plumber",
    degree: "SMP/MTs Sederajat",
    experience: "10 Years",
    about:
      "Dengan pengalaman menangani proyek skala kecil hingga rumah dua lantai, saya yakin dapat memenuhi kebutuhan plumbing Anda dengan profesional.",
    fees: 350000,
    address: {
      line1: "Jl. BB I No.77, RT.7/RW.8, Cipinang Muara, Kecamatan Jatinegara",
      line2: "Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13420",
    },
  },
];
