import React, { useState, useEffect, useRef, useMemo } from 'react';
import { flushSync } from 'react-dom';
import {
  BookOpen,
  Music,
  Sun,
  Moon,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Copy,
  Check,
  Sparkles,
  Flame,
  Maximize2,
  Minimize2,
  ListMusic,
  X,
  Leaf,
  Users,
  Mic,
  Heart,
  Calendar,
  Award,
  Layers,
  Snowflake,
  Star
} from 'lucide-react';

/**
 * ============================================================================
 * DATA TATA IBADAH NATAL FAKULTAS KEHUTANAN UNIVERSITAS SUMATERA UTARA 2026
 * Sumber Resmi: Tata Ibadah Natal 2026 Ver.1
 * ============================================================================
 */
const WORSHIP_DATA = {
  eventInfo: {
    title: 'Natal Fakultas Kehutanan USU 2026',
    institution: 'FACULTY OF FORESTRY — UNIVERSITAS SUMATERA UTARA',
    facultyId: 'Fakultas Kehutanan Universitas Sumatera Utara',
    date: 'Rabu, 16 Desember 2026',
    themeMain: 'SHINE HIS LIGHT',
    themeSub: 'SHARE HIS LOVE',
    fullTheme: 'Shine His Light, Share His Love',
    verseRef: 'Yohanes 8:12',
    subtheme:
      'Melalui Terang Kristus, kita dipersatukan dalam kasih untuk menjadi berkat bagi sesama.',
    tagline: 'Celebrate Christmas. Embrace the Light. Care for the Earth.',
    welcomeMessage: [
      'Selamat datang dalam Perayaan Natal Fakultas Kehutanan Universitas Sumatera Utara 2026.',
      'Kiranya melalui terang Kristus, kita dipersatukan dalam kasih untuk menjadi berkat bagi sesama.',
      'Mari rayakan Natal dengan penuh sukacita, sekaligus mewujudkan kepedulian terhadap lingkungan melalui langkah sederhana mengurangi penggunaan kertas.'
    ]
  },

  sections: [
    {
      id: 'pra-ibadah',
      code: 'A',
      shortTitle: 'Pra Ibadah',
      title: 'A. Pra Ibadah (Pembukaan dan Sambutan)',
      leader: 'Dipandu oleh MC',
      description:
        'Rangkaian pembukaan, pujian penyambutan, kata sambutan keluarga besar Fakultas Kehutanan USU, dan doa pembuka.',
      items: [
        {
          id: 'a-1',
          number: '1',
          title: 'Tari Prosesi (Pembuka)',
          category: 'prosesi',
          note: 'Prosesi pembuka menyambut seluruh jemaat dan tamu undangan dalam sukacita Natal.'
        },
        {
          id: 'a-2',
          number: '2',
          title: 'Pembukaan dan Salam Sapaan',
          category: 'mc',
          performer: 'MC'
        },
        {
          id: 'a-3',
          number: '3',
          title: 'Pujian Pembuka: "Hari yang Terbaik"',
          category: 'song',
          song: {
            id: 'song-hari-yang-terbaik',
            title: 'Hari yang Terbaik',
            subtitle: 'Pujian Pembuka Pra Ibadah',
            stanzas: [
              {
                type: 'Verse 1',
                lines: [
                  'Hidupku ada di tangan-Mu',
                  "Kau b'ri rancangan yang terindah",
                  'Tak hanya yang baik saja',
                  'yang kuterima'
                ]
              },
              {
                type: 'Verse 2',
                lines: [
                  'Walau tubuhku diremukkan',
                  'Walau jiwaku terkoyakkan',
                  'Pujianku takkan terhentikan',
                  "Roh-Mu yang memb'ri penghiburan"
                ]
              },
              {
                type: 'Pre-Chorus',
                lines: [
                  'Akan kupikul salibku',
                  'Cukuplah kasih setia-Mu',
                  'Ku bertahan, Kau kuatku',
                  'Teguhkan imanku'
                ]
              },
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Ku mau tetap bersyukur',
                  'Senantiasa bersyukur',
                  "S'gala yang kualami",
                  'Biar kehendak-Mu terjadi',
                  'Ku mau tetap bersyukur',
                  'Senantiasa bersyukur',
                  "Hatiku 'kan bersuka",
                  "S'bab hari ini hari yang terbaik"
                ]
              }
            ]
          }
        },
        {
          id: 'a-4',
          number: '4',
          title: 'Kata Sambutan',
          category: 'speeches',
          speakers: [
            { code: 'a)', role: 'Ketua Panitia Natal', name: 'Celvin' },
            { code: 'b)', role: 'Perwakilan KMK Kehutanan', name: null },
            { code: 'c)', role: 'Perwakilan BEM Sylva', name: null },
            { code: 'd)', role: 'Perwakilan Alumni', name: null },
            { code: 'e)', role: 'Perwakilan Ikahut (Ikatan Alumni Kehutanan)', name: null },
            { code: 'f)', role: 'Perwakilan Orang Tua', name: 'Orang Tua Celvin' },
            { code: 'g)', role: 'Perwakilan Dekanan/Dosen Fakultas', name: null }
          ]
        },
        {
          id: 'a-5',
          number: '5',
          title: 'Doa Pembuka',
          category: 'prayer',
          performer: 'Wakil Ketua'
        }
      ]
    },

    {
      id: 'ibadah-natal',
      code: 'B',
      shortTitle: 'Ibadah Natal',
      title: 'B. Ibadah Natal',
      leader: 'Dipandu oleh WL',
      description:
        'Tata ibadah utama Perayaan Natal Fakultas Kehutanan Universitas Sumatera Utara 2026.',
      items: [
        {
          id: 'b-1',
          number: '1',
          title: 'Musik Pengantar (Prelude)',
          category: 'liturgy-moment',
          performer: 'WL & SL memasuki ibadah',
          note: 'Jemaat bersaat teduh mempersiapkan hati memasuki ibadah Natal.'
        },
        {
          id: 'b-2',
          number: '2',
          title: 'Pujian Pembuka: "Joy to the World" medley "Dari Pulau dan Benua"',
          category: 'song-medley',
          performer: 'Jemaat & WL',
          note: 'Pujian pembuka jemaat dipandu oleh Worship Leader & Singers.'
        },
        {
          id: 'b-3',
          number: '3',
          title: 'Votum dan Introitus',
          category: 'responsive',
          note: 'Jemaat diundang bangkit berdiri dan merespons secara bergantian dengan Pemimpin Ibadah.',
          dialogue: [
            {
              speaker: 'Pemimpin',
              role: 'leader',
              text: '“Bersorak-soraklah bagi TUHAN, hai seluruh bumi!”'
            },
            {
              speaker: 'Jemaat',
              role: 'congregation',
              text: '“Beribadahlah kepada TUHAN dengan sukacita, datanglah ke hadapan-Nya dengan sorak-sorai!”'
            },
            {
              speaker: 'Pemimpin',
              role: 'leader',
              text: '“Ketahuilah, bahwa TUHANlah Allah;”'
            },
            {
              speaker: 'Jemaat',
              role: 'congregation',
              text: '“Dialah yang menjadikan kita dan punya Dialah kita, umat-Nya dan kawanan domba gembalaan-Nya.”'
            },
            {
              speaker: 'Pemimpin',
              role: 'leader',
              text: '“Masuklah melalui pintu gerbang-Nya dengan nyanyian syukur, ke dalam pelataran-Nya dengan puji-pujian,”'
            },
            {
              speaker: 'Jemaat',
              role: 'congregation',
              text: '“bersyukurlah kepada-Nya dan pujilah nama-Nya!”'
            },
            {
              speaker: 'Pemimpin dan Jemaat',
              role: 'unison',
              text: '“Sebab TUHAN itu baik, kasih setia-Nya untuk selama-lamanya, dan kesetiaan-Nya tetap turun-temurun. Amin.”'
            }
          ]
        },
        {
          id: 'b-4',
          number: '4',
          title: 'Pujian Jemaat: "Indahnya Kasih Tuhan"',
          category: 'song',
          song: {
            id: 'song-indahnya-kasih-tuhan',
            title: 'Indahnya Kasih Tuhan',
            subtitle: 'Pujian Jemaat',
            stanzas: [
              {
                type: 'Verse',
                lines: [
                  'Tuhan, sungguh, ku bersyukur',
                  'Kau menyertai hidupku selama ini',
                  "Bapa, ku bert'rima kasih",
                  'Untuk kasih setia-Mu',
                  'Yang tak pernah berakhir'
                ]
              },
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Aku ada hari ini',
                  'Karena Tuhan baik',
                  'Dan teramat baik bagiku'
                ]
              },
              {
                type: 'Verse 1',
                lines: [
                  'Semua yang kualami',
                  'Bersama-Mu kulewati',
                  'Indahnya kasih Tuhan',
                  'Seperti pelangi sehabis hujan'
                ]
              }
            ]
          }
        },
        {
          id: 'b-5',
          number: '5',
          title: 'Liturgi I — Penciptaan',
          category: 'liturgy-moment',
          note: 'Pembacaan liturgi kisah penciptaan alam semesta oleh Allah.'
        },
        {
          id: 'b-6',
          number: '6',
          title: 'Fragmen Teatrikal Penciptaan',
          category: 'performance',
          performer: 'Stb 2026'
        },
        {
          id: 'b-7',
          number: '7',
          title: 'Liturgi II — Kejatuhan Manusia dalam Dosa dan Janji Keselamatan',
          category: 'liturgy-moment',
          note: 'Pembacaan liturgi kejatuhan manusia ke dalam dosa serta janji Allah tentang Sang Juruselamat.'
        },
        {
          id: 'b-8',
          number: '8',
          title: 'Pujian Jemaat: "Hai Siarkan di Gunung — KJ. 120"',
          category: 'song',
          song: {
            id: 'song-hai-siarkan-di-gunung',
            title: 'Hai Siarkan di Gunung',
            hymnCode: 'KJ. 120',
            subtitle: 'Pujian Jemaat',
            stanzas: [
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Hai, siarkan di gunung',
                  'Di bukit dan di mana jua',
                  'Hai, siarkan di gunung',
                  'Lahirnya Almasih'
                ]
              },
              {
                type: 'Verse 1',
                lines: [
                  'Di waktu kaum gembala',
                  'Menjaga dombanya',
                  'Terpancar dari langit',
                  'Cahaya mulia'
                ]
              },
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Hai, siarkan di gunung',
                  'Di bukit dan di mana jua',
                  'Hai, siarkan di gunung',
                  'Lahirnya Almasih'
                ]
              },
              {
                type: 'Verse 2',
                lines: [
                  'Gembala sangat takut',
                  'Ketika mendengar',
                  'Nyanyian bala surga',
                  'Gempita menggelegar'
                ]
              }
            ]
          }
        },
        {
          id: 'b-9',
          number: '9',
          title: 'Fragmen Drama Kelahiran Kristus',
          category: 'performance',
          note: 'Dramatisasi peristiwa kelahiran Yesus Kristus Sang Terang Dunia.'
        },
        {
          id: 'b-10',
          number: '10',
          title: 'Pujian Jemaat: "Putri Sion, Nyanyilah — KJ. 91"',
          category: 'song',
          song: {
            id: 'song-putri-sion',
            title: 'Putri Sion, Nyanyilah',
            hymnCode: 'KJ. 91',
            subtitle: 'Pujian Jemaat',
            stanzas: [
              {
                type: 'Verse 1',
                lines: [
                  'Putri Sion nyanyilah',
                  'Soraklah Yerusalem',
                  'Mari sambut Rajamu',
                  'Raja damai terimalah',
                  'Putri Sion nyanyilah',
                  'Soraklah Yerusalem'
                ]
              },
              {
                type: 'Verse 2',
                lines: [
                  'Hosiana Putra Daud',
                  'UmatMu berkatilah',
                  'Dirikanlah takhtaMu',
                  'Maha tinggi Mulia',
                  'Hosiana Putra Daud',
                  'UmatMu berkatilah'
                ]
              }
            ]
          }
        },
        {
          id: 'b-11',
          number: '11',
          title: 'Penyalaan Lilin & Pujian Jemaat: "Malam Kudus — KJ. 92"',
          category: 'candle-song',
          isCandleMoment: true,
          note: 'Prosesi penyalaan lilin Natal sebagai simbol Terang Kristus yang bersinar dalam kegelapan, diiringi pujian jemaat "Malam Kudus".',
          song: {
            id: 'song-malam-kudus',
            title: 'Malam Kudus',
            hymnCode: 'KJ. 92',
            subtitle: 'Pujian Saat Penyalaan Lilin',
            stanzas: [
              {
                type: 'Verse 1',
                lines: [
                  'Malam kudus, sunyi senyap;',
                  'dunia terlelap.',
                  'Hanya dua berjaga terus',
                  'ayah bunda mesra dan kudus;',
                  'Anak tidur tenang,',
                  'Anak tidur tenang.'
                ]
              },
              {
                type: 'Verse 2',
                lines: [
                  'Malam kudus, sunyi senyap.',
                  'Kabar Baik menggegap;',
                  'bala sorga menyanyikannya,',
                  'kaum gembala menyaksikannya:',
                  '"Lahir Raja Syalom,',
                  'lahir Raja Syalom!"'
                ]
              },
              {
                type: 'Verse 3',
                lines: [
                  'Malam kudus, sunyi senyap.',
                  'Kurnia dan berkat',
                  'tercermin bagi kami terus',
                  'di wajahMu, ya Anak kudus,',
                  'cinta kasih kekal,',
                  'cinta kasih kekal.'
                ]
              }
            ]
          }
        },
        {
          id: 'b-12',
          number: '12',
          title: 'Persembahan Puji-pujian melalui Koor',
          category: 'choir',
          choirs: [
            { label: 'Persembahan pujian (Koor I)', group: 'Stambuk 2026' },
            { label: 'Persembahan pujian (Koor II)', group: 'Stambuk 2025' }
          ]
        },
        {
          id: 'b-13',
          number: '13',
          title: 'Pujian Pengantar Renungan: "Jadi S\'perti-Mu"',
          category: 'song',
          song: {
            id: 'song-jadi-sperti-mu',
            title: "Jadi S'perti-Mu",
            subtitle: 'Pujian Pengantar Renungan',
            stanzas: [
              {
                type: 'Verse 1',
                lines: [
                  'Bapa, Kau setia',
                  'Tak kan meninggalkan',
                  'Dan ku percaya Engkau milikku',
                  'Dan ku milikMu'
                ]
              },
              {
                type: 'Verse 2',
                lines: [
                  'Kerinduanku tinggikan nama-Mu',
                  "Kar'na ku tahu Engkau dalamku",
                  'Dan ku dalam-Mu'
                ]
              },
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Ubah hatiku seputih hati-Mu',
                  'Setulus salib-Mu, Kasih-Mu Tuhan',
                  'Biar mataku seperti mata-Mu',
                  'Pancarkan kasih-Mu, Ku mau jadi',
                  'Seperti-Mu'
                ]
              }
            ]
          }
        },
        {
          id: 'b-14',
          number: '14',
          title: 'Renungan Natal',
          category: 'sermon',
          note: 'Pemberitaan Firman Tuhan berdasarkan tema "Shine His Light, Share His Love" (Yohanes 8:12).'
        },
        {
          id: 'b-15',
          number: '15',
          title: 'Respon Firman: "Firman-Mu Pelita bagi Kakiku"',
          category: 'song',
          song: {
            id: 'song-firman-mu-pelita',
            title: 'Firman-Mu Pelita bagi Kakiku',
            subtitle: 'Pujian Respon Firman',
            stanzas: [
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  "Firman-Mu, p'lita bagi kakiku",
                  'Terang bagi jalanku',
                  "Firman-Mu, p'lita bagi kakiku",
                  'Terang bagi jalanku'
                ]
              },
              {
                type: 'Verse',
                lines: [
                  'Waktu ku bimbang',
                  'Dan hilang jalanku',
                  'Tetaplah Kau di sisiku',
                  'Dan takkan ku takut',
                  'Asal Kau di dekatku',
                  'Besertaku selamanya'
                ]
              },
              {
                type: 'Ending / Chorus',
                isChorus: true,
                lines: [
                  "Firman-Mu, p'lita bagi kakiku",
                  'Terang bagi jalanku',
                  "Firman-Mu, p'lita bagi kakiku",
                  'Terang bagi jalanku'
                ]
              }
            ]
          }
        },
        {
          id: 'b-16',
          number: '16',
          title: 'Persembahan Syukur (Kolekte): "Betapa Kita Tidak Bersyukur — KJ. 337"',
          category: 'song-multilang',
          note: 'Persembahan syukur diiringi pujian dalam 5 bahasa: Bahasa Indonesia, Bahasa Nias, Bahasa Batak, Bahasa Simalungun, dan Bahasa Pak-Pak.',
          song: {
            id: 'song-betapa-kita-tidak-bersyukur',
            title: 'Betapa Kita Tidak Bersyukur',
            hymnCode: 'KJ. 337',
            subtitle: 'Pujian Persembahan Syukur (5 Bahasa)',
            isMultiLanguage: true,
            stanzas: [
              {
                type: 'Verse 1',
                language: 'Bahasa Indonesia',
                lines: [
                  'Betapa kita tidak bersyukur',
                  'Bertanah air kaya dan subur',
                  'Lautnya luas gunungnya megah',
                  'Menghijau padang bukit dan lembah'
                ]
              },
              {
                type: 'Chorus',
                language: 'Bahasa Indonesia',
                isChorus: true,
                lines: [
                  'Itu semua, berkat karunia,',
                  'Allah yang agung mahakuasa',
                  'Itu semua, berkat karunia,',
                  'Allah yang agung mahakuasa'
                ]
              },
              {
                type: 'Verse 2',
                language: 'Bahasa Nias',
                lines: [
                  "Ta'andrö saohagölö khö Zokhö,",
                  'Same tanö sa. tabö sinanö.',
                  'Daso, he hili, he bawa danö,',
                  'Asi sebolo, sawakhö dödö.'
                ]
              },
              {
                type: 'Chorus',
                language: 'Bahasa Nias',
                isChorus: true,
                lines: [
                  "Da'ö sa fefu, oi howuhowu,",
                  "Ni'a'asogö Yehowa Sokhö.",
                  "Da'ö sa fefu, oi howuhowu,",
                  "Ni'a'asogö Yehowa Sokhö."
                ]
              },
              {
                type: 'Verse 3',
                language: 'Bahasa Batak',
                lines: [
                  'Tarsunggul hamu par-Huria I',
                  'Sai tatap sude. tinompa-Na i',
                  'Bumi na lambok, dolok na timbo',
                  'Adong ma laut, adong ma sunge'
                ]
              },
              {
                type: 'Chorus',
                language: 'Bahasa Batak',
                isChorus: true,
                lines: [
                  'I ma sudena, sian Debata,',
                  'Gok asi roha-Na tu hita on',
                  'I ma sudena, sian Debata,',
                  'Gok asi roha-Na tu hita on'
                ]
              },
              {
                type: 'Verse 4',
                language: 'Bahasa Simalungun',
                lines: [
                  'Hatahononta diatei tupa ma',
                  'ai Negaranta tanoh na lambut',
                  'Laut bolag dologni pe ratah,',
                  'talun jenges ampar do haganup'
                ]
              },
              {
                type: 'Chorus',
                language: 'Bahasa Simalungun',
                isChorus: true,
                lines: [
                  'In haganupan, pasu-pasu-Ni,',
                  'simada kuasa Tuhan Naibata.',
                  'In haganupan, pasu-pasu-Ni,',
                  'simada kuasa Tuhan Naibata.'
                ]
              },
              {
                type: 'Verse 5',
                language: 'Bahasa Pak-Pak',
                lines: [
                  'Kasa ndia kita oda lolo',
                  'mbellang tanoh ta dom kini nduma',
                  'lautna amak delleng pe mende',
                  'meratah soh mi kelbeng kelbeng i.'
                ]
              },
              {
                type: 'Chorus',
                language: 'Bahasa Pak-Pak',
                isChorus: true,
                lines: [
                  'Karina idi, kumena maseh,',
                  'ate Debata siperkelleng i',
                  'Karina idi, kumena maseh,',
                  'ate Debata siperkelleng i.'
                ]
              }
            ]
          }
        },
        {
          id: 'b-17',
          number: '17',
          title: 'Penampilan Khusus',
          category: 'performance',
          performer: 'Stambuk 2025'
        },
        {
          id: 'b-18',
          number: '18',
          title: 'Persembahan Puji-pujian melalui Koor',
          category: 'choir',
          choirs: [
            { label: 'Persembahan pujian (Koor III)', group: 'Stambuk 2023' },
            { label: 'Persembahan pujian (Koor IV)', group: 'Stambuk 2024' }
          ]
        },
        {
          id: 'b-19',
          number: '19',
          title: 'Pujian Jemaat: "Natal adalah Kisah Kasih yang Terindah"',
          category: 'song',
          song: {
            id: 'song-natal-adalah-kisah-kasih',
            title: 'Natal adalah Kisah Kasih yang Terindah',
            subtitle: 'Pujian Jemaat',
            stanzas: [
              {
                type: 'Verse',
                lines: [
                  'Bersukacitalah',
                  'Mari sambut Sang Raja Damai',
                  'Juru slamat dunia',
                  'Datang tuk menebus umatNya'
                ]
              },
              {
                type: 'Pre-Chorus',
                lines: [
                  'Kabar sukacita untuk kita semua',
                  'Yang berharap kepadaNya'
                ]
              },
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Natal adalah kisah kasih yang terindah',
                  'KasihNya selamatkan setiap dosa manusia',
                  'Natal adalah kisah kasih yang terindah',
                  'Tuhan beserta kita Immanuel'
                ]
              }
            ]
          }
        },
        {
          id: 'b-20',
          number: '20',
          title: 'Penampilan Visualisasi: "Dari Kegelapan Menuju Terang Kristus"',
          category: 'performance',
          note: 'Visualisasi perjalanan iman dari kegelapan menuju terang Kristus.'
        },
        {
          id: 'b-21',
          number: '21',
          title: 'Pujian Jemaat: "Natal di Hatiku"',
          category: 'song',
          song: {
            id: 'song-natal-di-hatiku',
            title: 'Natal di Hatiku',
            subtitle: 'Pujian Jemaat',
            stanzas: [
              {
                type: 'Verse 1',
                lines: [
                  'Seperti Palungan',
                  'Layakkanlah Hatiku',
                  'MenyambutMu Tuhan'
                ]
              },
              {
                type: 'Verse 2',
                lines: [
                  'Seperti Emas, Kemenyan',
                  'Dan Mur, Biar Hidupku',
                  'Berkenan Pada-Mu'
                ]
              },
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Sebab Natal Tak Akan Berarti',
                  'Tanpa KasihMu, Lahir Di Hatiku',
                  'Hanya BersamaMu, Yesus Kurasakan',
                  'Selalu...',
                  'Indahnya Natal Di Hatiku'
                ]
              },
              {
                type: 'Bridge / Ending',
                lines: [
                  'Bersama Paduan Suara, Surga Ku Bernyanyi',
                  'Kemuliaan Di Tempat Maha Tinggi',
                  'Dan Damai Sejahtera, Di Antara Manusia',
                  'Yang Hidupnya Berkenan KepadaMu'
                ]
              }
            ]
          }
        },
        {
          id: 'b-22',
          number: '22',
          title: 'Doa dan Penutup Ibadah',
          category: 'closing-prayer',
          subItems: [
            'Doa syafaat + Doa Bapa Kami',
            'Berkat'
          ]
        },
        {
          id: 'b-23',
          number: '23',
          title: 'Nyanyian Penutup: "Kami Memuji Kebesaran-Mu"',
          category: 'song',
          song: {
            id: 'song-kami-memuji-kebesaran-mu',
            title: 'Kami Memuji Kebesaran-Mu',
            subtitle: 'Nyanyian Penutup Ibadah',
            stanzas: [
              {
                type: 'Chorus',
                isChorus: true,
                lines: [
                  'Kami Memuji KebesaranMu',
                  'Ajaib Tuhan, Ajaib Tuhan',
                  'Kami Memuji KebesaranMu',
                  'Ajaib Tuhan, Ajaib Tuhan'
                ]
              },
              {
                type: 'Chorus (2x)',
                isChorus: true,
                repeatBadge: '2x',
                lines: [
                  'Then Sings My Soul,',
                  'My Savior God, To Thee,',
                  'How Great Thou Art,',
                  'How Great Thou Art.'
                ]
              }
            ]
          }
        }
      ]
    },

    {
      id: 'pasca-ibadah',
      code: 'C',
      shortTitle: 'Pasca Ibadah',
      title: 'C. Pasca Ibadah (Ramah Tamah)',
      leader: 'Dipandu oleh MC',
      description:
        'Kebersamaan sukacita Natal, pengumuman panitia, panggung bebas, dokumentasi bersama, dan jamuan kasih.',
      items: [
        {
          id: 'c-1',
          number: '1',
          title: 'Kata Penutup + Pengumuman',
          category: 'mc',
          performer: 'MC & Panitia'
        },
        {
          id: 'c-2',
          number: '2',
          title: 'Lucky Draw',
          category: 'fellowship',
          note: 'Pembagian doorprize & kenang-kenangan Natal bagi jemaat yang hadir.'
        },
        {
          id: 'c-3',
          number: '3',
          title: 'Persembahan Lagu / Panggung Bebas',
          category: 'fellowship',
          note: 'Persembahan talenta dan sukacita kebersamaan keluarga besar Kehutanan USU.'
        },
        {
          id: 'c-4',
          number: '4',
          title: 'Sesi Foto',
          category: 'fellowship',
          note: 'Dokumentasi bersama per stambuk, dosen, alumni, orang tua, dan panitia.'
        },
        {
          id: 'c-5',
          number: '5',
          title: 'Jamuan Kasih',
          category: 'fellowship',
          note: 'Ramah tamah dan makan bersama dalam kasih persaudaraan.'
        }
      ]
    }
  ]
};

/**
 * ============================================================================
 * CUSTOM BOTANICAL & CHRISTMAS SVG ILLUSTRATIONS
 * ============================================================================
 */

// 1. Emblem Fakultas Kehutanan USU (Customizable Placeholder Crest)
const ForestryCrestLogo = ({ className = 'w-20 h-20' }) => (
  <img
    src="./Logo%20Natal%2026.png"
    alt="Logo Natal 2026"
    className={`${className} object-cover scale-[1.2]`}
    draggable="false"
  />
);

// 2. Hero Forest Night & Starlight Landscape SVG
const HeroForestBackdrop = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
    {/* Deep Cinematic Forest Night + Maroon Vignette */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 50% 18%, rgba(169, 216, 232, 0.22) 0%, rgba(22, 71, 52, 0.92) 48%, rgba(112, 31, 50, 0.88) 100%)'
      }}
    />

    {/* Periodic Shooting Star Streaks across the Christmas Night Sky */}
    <div className="shooting-star" style={{ top: '12%', left: '18%', animationDelay: '1.5s' }} />
    <div className="shooting-star" style={{ top: '22%', left: '62%', animationDelay: '7.5s' }} />

    {/* Heavenly Light Rays (Shine His Light) */}
    <svg
      className="absolute inset-0 w-full h-full opacity-60 animate-pulse-slow"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="starBurst" cx="50%" cy="14%" r="55%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.72" />
          <stop offset="25%" stopColor="#A9D8E8" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#D4AF65" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#164734" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rayGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#A9D8E8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#starBurst)" />

      {/* Subtle Light Beams */}
      <polygon points="720,90 420,900 560,900" fill="url(#rayGrad)" />
      <polygon points="720,90 660,900 780,900" fill="url(#rayGrad)" />
      <polygon points="720,90 880,900 1020,900" fill="url(#rayGrad)" />

      {/* Twinkling Starfield with Staggered Glow */}
      {[
        [180, 120, 2.4, '#FFFDF8', '0s'],
        [310, 210, 1.7, '#A9D8E8', '0.8s'],
        [440, 95, 2.7, '#D4AF65', '1.4s'],
        [560, 180, 2.0, '#FFFDF8', '2.1s'],
        [890, 150, 2.6, '#D4AF65', '0.5s'],
        [1020, 90, 1.9, '#A9D8E8', '1.9s'],
        [1160, 200, 2.5, '#FFFDF8', '1.1s'],
        [1290, 130, 1.8, '#D4AF65', '2.6s'],
        [240, 320, 1.6, '#A9D8E8', '1.7s'],
        [1210, 310, 1.7, '#A9D8E8', '0.3s'],
        [630, 75, 2.2, '#FFFDF8', '2.3s'],
        [810, 70, 2.3, '#FFFDF8', '1.2s']
      ].map(([cx, cy, r, fill, delay], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={r}
          fill={fill}
          className="animate-twinkle"
          style={{ animationDelay: delay }}
        />
      ))}
    </svg>

    {/* Layered Pine Forest Silhouettes at Bottom with Gentle Forest Breeze Sway */}
    <svg
      className="absolute bottom-0 left-0 right-0 w-full h-44 sm:h-64 md:h-72"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      {/* Distant Misty Ridge */}
      <path
        d="M0,210 Q240,155 480,195 T960,180 T1440,205 L1440,320 L0,320 Z"
        fill="#103627"
        fillOpacity="0.65"
      />
      {/* Mid Pine Tree Layer */}
      <path
        className="animate-sway-slow"
        d="M0,320 L0,245 L35,205 L55,235 L90,180 L125,235 L155,195 L195,245 L235,170 L275,240 L315,190 L355,245 L405,165 L455,240 L500,195 L545,245 L600,175 L650,240 L700,185 L750,240 L805,160 L860,240 L910,195 L960,245 L1015,170 L1070,240 L1120,190 L1175,245 L1230,165 L1285,240 L1335,190 L1390,245 L1440,200 L1440,320 Z"
        fill="#0D2B1F"
        fillOpacity="0.88"
      />
      {/* Foreground Deep Evergreen Canopy */}
      <path
        d="M0,320 L0,275 L45,220 L85,275 L130,200 L180,275 L225,230 L275,280 L330,195 L385,275 L440,225 L495,280 L555,205 L615,280 L675,235 L735,280 L795,195 L855,280 L915,225 L975,280 L1035,200 L1095,280 L1155,230 L1215,280 L1275,195 L1335,275 L1390,220 L1440,275 L1440,320 Z"
        fill="#081C14"
      />
    </svg>
  </div>
);

// 3. Environmental Stewardship Illustration (Earth, Pines, Leaves, Starlight)
const EnvironmentalForestIllustration = () => (
  <svg
    viewBox="0 0 420 260"
    className="w-full max-w-md mx-auto h-auto"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Ilustrasi Kepedulian Bumi dan Hutan Natal"
  >
    <defs>
      <radialGradient id="ecoGlow" cx="50%" cy="42%" r="50%">
        <stop offset="0%" stopColor="#A9D8E8" stopOpacity="0.45" />
        <stop offset="55%" stopColor="#D4AF65" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#164734" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="earthGrad" x1="140" y1="70" x2="280" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#267356" />
        <stop offset="55%" stopColor="#164734" />
        <stop offset="100%" stopColor="#0E3023" />
      </linearGradient>
      <linearGradient id="goldLeaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F2DA9B" />
        <stop offset="100%" stopColor="#D4AF65" />
      </linearGradient>
    </defs>

    {/* Ambient Starlight Halo */}
    <circle cx="210" cy="128" r="115" fill="url(#ecoGlow)" />

    {/* Guiding Star Above Earth */}
    <path
      d="M210 16L213.8 29.2L227 33L213.8 36.8L210 50L206.2 36.8L193 33L206.2 29.2L210 16Z"
      fill="url(#goldLeaf)"
    />
    <line x1="210" y1="54" x2="210" y2="72" stroke="#D4AF65" strokeWidth="1.2" strokeDasharray="2 3" />

    {/* Minimalist Orbit Ring */}
    <ellipse
      cx="210"
      cy="135"
      rx="132"
      ry="44"
      transform="rotate(-12 210 135)"
      stroke="#A9D8E8"
      strokeWidth="1.2"
      strokeDasharray="4 4"
      strokeOpacity="0.65"
    />

    {/* Earth Sphere */}
    <circle cx="210" cy="136" r="66" fill="url(#earthGrad)" stroke="#D4AF65" strokeWidth="2" />

    {/* Continents / Forest Canopy Contours on Globe */}
    <path
      d="M172 104C185 98 202 103 207 115C212 127 198 136 192 146C186 156 196 172 184 179C170 173 158 156 157 137C156 122 162 110 172 104Z"
      fill="#A9D8E8"
      fillOpacity="0.28"
    />
    <path
      d="M226 92C242 96 258 112 260 130C262 148 249 166 234 173C224 166 226 151 221 140C216 129 209 121 215 108C219 100 222 95 226 92Z"
      fill="#A9D8E8"
      fillOpacity="0.24"
    />

    {/* Pine Trees Crowned on Top of Globe */}
    <path d="M210 56L194 82H203L190 100H230L217 82H226L210 56Z" fill="#1C5C43" stroke="#D4AF65" strokeWidth="1.2" />
    <path d="M182 68L170 88H177L167 102H195L182 68Z" fill="#164734" stroke="#A9D8E8" strokeWidth="0.9" />
    <path d="M238 68L250 88H243L253 102H225L238 68Z" fill="#164734" stroke="#A9D8E8" strokeWidth="0.9" />

    {/* Christmas Bauble Ornaments Hanging from Botanical Branches */}
    <circle cx="198" cy="86" r="2.6" fill="#D4AF65" />
    <circle cx="218" cy="91" r="2.6" fill="#701F32" stroke="#F5EBDD" strokeWidth="0.8" />
    <circle cx="207" cy="76" r="2.2" fill="#A9D8E8" />

    {/* Botanical Laurel / Fern Leaves Cradling the Earth */}
    <path
      d="M126 168C144 198 175 216 210 218"
      stroke="url(#goldLeaf)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M294 168C276 198 245 216 210 218"
      stroke="url(#goldLeaf)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Left Leaves */}
    <ellipse cx="136" cy="176" rx="11" ry="5" transform="rotate(-35 136 176)" fill="#246B50" stroke="#D4AF65" strokeWidth="0.9" />
    <ellipse cx="155" cy="194" rx="12" ry="5.5" transform="rotate(-22 155 194)" fill="#246B50" stroke="#D4AF65" strokeWidth="0.9" />
    <ellipse cx="179" cy="208" rx="12" ry="5.5" transform="rotate(-10 179 208)" fill="#246B50" stroke="#D4AF65" strokeWidth="0.9" />
    {/* Right Leaves */}
    <ellipse cx="284" cy="176" rx="11" ry="5" transform="rotate(35 284 176)" fill="#246B50" stroke="#D4AF65" strokeWidth="0.9" />
    <ellipse cx="265" cy="194" rx="12" ry="5.5" transform="rotate(22 265 194)" fill="#246B50" stroke="#D4AF65" strokeWidth="0.9" />
    <ellipse cx="241" cy="208" rx="12" ry="5.5" transform="rotate(10 241 208)" fill="#246B50" stroke="#D4AF65" strokeWidth="0.9" />

    {/* Small Ambient Stars */}
    <circle cx="96" cy="96" r="2.2" fill="#D4AF65" />
    <circle cx="328" cy="92" r="2.2" fill="#A9D8E8" />
    <circle cx="110" cy="144" r="1.8" fill="#A9D8E8" />
    <circle cx="314" cy="148" r="1.8" fill="#D4AF65" />
  </svg>
);

// 4. Minimalist Pine & Foliage Footer Ornament
const FooterPineOrnament = () => (
  <svg
    viewBox="0 0 320 56"
    className="w-64 h-12 mx-auto"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <line x1="16" y1="36" x2="124" y2="36" stroke="#D4AF65" strokeWidth="1" strokeOpacity="0.55" />
    <line x1="196" y1="36" x2="304" y2="36" stroke="#D4AF65" strokeWidth="1" strokeOpacity="0.55" />
    {/* Center Minimalist Pine Tree */}
    <path d="M160 10L147 28H154L144 42H176L166 28H173L160 10Z" fill="#D4AF65" fillOpacity="0.88" />
    <rect x="158.5" y="42" width="3" height="6" fill="#D4AF65" />
    {/* Star Topper */}
    <circle cx="160" cy="6" r="2.3" fill="#A9D8E8" />
    {/* Botanical Side Sprigs */}
    <ellipse cx="133" cy="36" rx="6" ry="2.6" fill="#A9D8E8" fillOpacity="0.65" />
    <ellipse cx="187" cy="36" rx="6" ry="2.6" fill="#A9D8E8" fillOpacity="0.65" />
  </svg>
);

// 5. Global Ambient Snowfall & Sparkling Starlight Canvas (Passes Across Every Slide/Section)
const ChristmasAmbientParticles = ({ darkMode, readingMode }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Responsive particle count so mobile stays ultra-smooth and readable
    const isMobile = width < 640;
    const totalParticles = readingMode ? (isMobile ? 16 : 26) : isMobile ? 32 : 58;

    const createParticle = (initialY = null) => {
      // Mix of delicate snow crystals (55%) and warm golden/light-blue light sparkles (45%)
      const isSparkle = Math.random() < 0.45;
      const palette = isSparkle
        ? ['#D4AF65', '#F7E3A8', '#A9D8E8', '#FFFDF8']
        : ['#FFFDF8', '#E3F3F8', '#A9D8E8'];

      return {
        x: Math.random() * width,
        y: initialY !== null ? initialY : Math.random() * height,
        radius: isSparkle ? Math.random() * 2.2 + 1.0 : Math.random() * 2.6 + 1.1,
        speedY: isSparkle ? Math.random() * 0.45 + 0.18 : Math.random() * 0.75 + 0.32,
        driftFreq: Math.random() * 0.015 + 0.005,
        driftAmp: Math.random() * 0.7 + 0.25,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.035 + 0.015,
        isSparkle,
        isCrystal: !isSparkle && Math.random() < 0.32,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.015
      };
    };

    const particles = Array.from({ length: totalParticles }, () => createParticle());

    const drawSnowCrystal = (x, y, r, rot, alpha, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-r * 1.4, 0);
        ctx.lineTo(r * 1.4, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawFourPointStar = (x, y, r, rot, alpha, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      const outer = r * 2.1;
      const inner = r * 0.45;
      for (let i = 0; i < 8; i++) {
        const dist = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / 4;
        const px = Math.cos(angle) * dist;
        const py = Math.sin(angle) * dist;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += Math.sin(tick * p.driftFreq + p.phase) * p.driftAmp;
        p.rotation += p.rotSpeed;

        // Recycle smoothly when passing bottom or horizontal bounds
        if (p.y > height + 12) {
          particles[i] = createParticle(-10);
          continue;
        }
        if (p.x > width + 15) p.x = -10;
        if (p.x < -15) p.x = width + 10;

        const twinkle = 0.45 + 0.55 * Math.sin(tick * p.twinkleSpeed + p.phase);
        const baseAlpha = darkMode
          ? p.isSparkle
            ? 0.78 * twinkle
            : 0.62 * twinkle
          : p.isSparkle
          ? 0.68 * twinkle
          : 0.55 * twinkle;

        if (p.isSparkle) {
          ctx.save();
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          drawFourPointStar(p.x, p.y, p.radius, p.rotation, baseAlpha, p.color);
          ctx.restore();
        } else if (p.isCrystal) {
          drawSnowCrystal(p.x, p.y, p.radius, p.rotation, baseAlpha, p.color);
        } else {
          ctx.save();
          ctx.globalAlpha = baseAlpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = darkMode ? 6 : 3;
          ctx.shadowColor = '#A9D8E8';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [darkMode, readingMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
    />
  );
};

// 6. Swaying Christmas Ornament & Botanical Section Divider
const ChristmasSectionDivider = ({ darkMode }) => (
  <div
    className="my-10 flex items-center justify-center gap-4 select-none pointer-events-none"
    aria-hidden="true"
  >
    <span
      className={`h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent ${
        darkMode ? 'to-[#D4AF65]/50' : 'to-[#701F32]/30'
      }`}
    />
    <div className="flex items-center gap-3">
      {/* Left Hanging Bauble */}
      <svg viewBox="0 0 28 40" className="w-6 h-9 animate-ornament-swing origin-top">
        <line x1="14" y1="0" x2="14" y2="12" stroke="#D4AF65" strokeWidth="1.2" />
        <rect x="11.5" y="10" width="5" height="3" rx="1" fill="#D4AF65" />
        <circle cx="14" cy="24" r="10" fill="#164734" stroke="#D4AF65" strokeWidth="1.4" />
        <path d="M9 24C11 21 17 21 19 24" stroke="#A9D8E8" strokeWidth="1.1" fill="none" />
      </svg>

      {/* Center Guiding Bethlehem Star */}
      <svg viewBox="0 0 40 40" className="w-8 h-8 animate-pulse-slow">
        <path
          d="M20 2L23.5 14.5L36 18L23.5 21.5L20 34L16.5 21.5L4 18L16.5 14.5L20 2Z"
          fill="#D4AF65"
        />
        <circle cx="20" cy="18" r="3" fill="#FFFDF8" />
      </svg>

      {/* Right Hanging Bauble */}
      <svg
        viewBox="0 0 28 40"
        className="w-6 h-9 animate-ornament-swing origin-top"
        style={{ animationDelay: '1.2s' }}
      >
        <line x1="14" y1="0" x2="14" y2="12" stroke="#D4AF65" strokeWidth="1.2" />
        <rect x="11.5" y="10" width="5" height="3" rx="1" fill="#D4AF65" />
        <circle cx="14" cy="24" r="10" fill="#701F32" stroke="#D4AF65" strokeWidth="1.4" />
        <circle cx="14" cy="24" r="2.2" fill="#D4AF65" />
      </svg>
    </div>
    <span
      className={`h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent ${
        darkMode ? 'to-[#D4AF65]/50' : 'to-[#701F32]/30'
      }`}
    />
  </div>
);

// 7. Animated Glowing Candle Illustration for "Penyalaan Lilin — Malam Kudus"
const AnimatedChristmasCandle = ({ lit }) => (
  <div className="relative w-14 h-20 flex items-center justify-center shrink-0 select-none">
    {/* Warm Radial Halo */}
    {lit && (
      <div
        className="absolute -top-2 w-16 h-16 rounded-full animate-halo-pulse pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,200,0.65) 0%, rgba(212,175,101,0.28) 48%, rgba(212,175,101,0) 75%)'
        }}
      />
    )}
    <svg viewBox="0 0 64 92" className="w-14 h-20 relative z-10" fill="none">
      {/* Rising Sparkles when Lit */}
      {lit && (
        <>
          <circle cx="25" cy="16" r="1.5" fill="#FFFDF8" className="animate-float-spark" />
          <circle
            cx="39"
            cy="12"
            r="1.3"
            fill="#D4AF65"
            className="animate-float-spark"
            style={{ animationDelay: '0.9s' }}
          />
        </>
      )}

      {/* Outer & Inner Flame */}
      {lit && (
        <g className="animate-candle origin-[32px_34px]">
          <path
            d="M32 10C32 10 41 21 41 28.5C41 33.5 37 37 32 37C27 37 23 33.5 23 28.5C23 21 32 10 32 10Z"
            fill="#F59E0B"
            fillOpacity="0.88"
          />
          <path
            d="M32 16C32 16 37.5 23 37.5 28C37.5 31.2 35 33.8 32 33.8C29 33.8 26.5 31.2 26.5 28C26.5 23 32 16 32 16Z"
            fill="#FFFDF8"
          />
        </g>
      )}

      {/* Wick */}
      <line x1="32" y1="35" x2="32" y2="41" stroke="#252525" strokeWidth="1.8" strokeLinecap="round" />

      {/* Candle Body */}
      <rect
        x="22"
        y="41"
        width="20"
        height="36"
        rx="4"
        fill="#FFFDF8"
        stroke="#D4AF65"
        strokeWidth="1.5"
      />
      {/* Melted Wax Drip */}
      <path
        d="M22 45C25 45 26 51 28 51C30 51 30 46 33 46C36 46 37 53 39 53C40.5 53 42 49 42 47"
        stroke="#F5EBDD"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Golden Candle Holder Dish */}
      <path d="M14 78H50L45 84H19L14 78Z" fill="#D4AF65" />
      <circle cx="48" cy="75" r="3" stroke="#D4AF65" strokeWidth="1.6" />
    </svg>
  </div>
);

/**
 * ============================================================================
 * COLLAPSIBLE SONGBOOK CARD COMPONENT
 * ============================================================================
 */
const SongCard = ({ song, isOpen, onToggle, darkMode, fontScale, onCopySuccess }) => {
  const [copied, setCopied] = useState(false);

  const lyricSizeClass =
    fontScale === 'sm'
      ? 'text-[14px] sm:text-[15px] leading-[1.68]'
      : fontScale === 'lg'
      ? 'text-[17.5px] sm:text-[20px] leading-[1.82]'
      : 'text-[15.5px] sm:text-[17.5px] leading-[1.75]';

  const handleCopyLyrics = (e) => {
    e.stopPropagation();
    const header = song.hymnCode ? `${song.title} (${song.hymnCode})` : song.title;
    const body = song.stanzas
      .map((st) => {
        const label = st.language ? `[${st.type} — ${st.language}]` : `[${st.type}]`;
        return `${label}\n${st.lines.join('\n')}`;
      })
      .join('\n\n');
    const fullText = `${header}\n\n${body}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText).catch(() => {});
    }
    setCopied(true);
    onCopySuccess(`Lirik "${song.title}" berhasil disalin`);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      id={song.id}
      className={`mt-3.5 sm:mt-4 rounded-2xl border overflow-hidden transition-all duration-300 ${
        darkMode
          ? 'bg-[#0E221A]/90 border-[#D4AF65]/35 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-[#FFFDF8] border-[#701F32]/20 shadow-[0_6px_24px_rgba(112,31,50,0.06)]'
      }`}
    >
      {/* Accordion Header (Minimum 48px Touch Target) */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full min-h-[52px] text-left px-3.5 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-2.5 sm:gap-3 transition-colors ${
          darkMode ? 'hover:bg-[#164734]/45' : 'hover:bg-[#F5EBDD]/65'
        }`}
      >
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
          <span
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 ${
              darkMode
                ? 'bg-[#701F32] text-[#D4AF65]'
                : 'bg-[#701F32]/10 text-[#701F32]'
            }`}
          >
            <Music className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h4
                className={`font-serif text-[17px] sm:text-xl font-bold leading-snug break-words ${
                  darkMode ? 'text-[#FFFDF8]' : 'text-[#701F32]'
                }`}
              >
                {song.title}
              </h4>
              {song.hymnCode && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide bg-[#D4AF65]/20 text-[#D4AF65] border border-[#D4AF65]/40">
                  {song.hymnCode}
                </span>
              )}
              {song.isMultiLanguage && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-medium bg-[#164734] text-[#A9D8E8]">
                  5 Bahasa
                </span>
              )}
            </div>
            {song.subtitle && (
              <p
                className={`text-[11px] sm:text-xs mt-0.5 ${
                  darkMode ? 'text-[#A9D8E8]/80' : 'text-[#252525]/65'
                }`}
              >
                {song.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`hidden sm:inline-block text-xs font-medium px-2.5 py-1 rounded-lg ${
              darkMode
                ? 'bg-[#164734]/60 text-[#F5EBDD]/85'
                : 'bg-[#F5EBDD] text-[#701F32]'
            }`}
          >
            {isOpen ? 'Tutup Lirik' : 'Buka Lirik'}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              darkMode
                ? 'border-[#D4AF65]/40 text-[#D4AF65]'
                : 'border-[#701F32]/25 text-[#701F32]'
            }`}
          >
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </div>
      </button>

      {/* Accordion Content */}
      <div
        aria-hidden={!isOpen}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`px-3.5 pb-4 pt-2 sm:px-6 sm:pb-6 border-t ${
              darkMode ? 'border-[#D4AF65]/20' : 'border-[#701F32]/10'
            }`}
          >
          {/* Utility Bar inside Song Card */}
          <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4 pt-1">
            <span
              className={`text-[11px] sm:text-xs italic ${
                darkMode ? 'text-[#A9D8E8]/80' : 'text-[#164734]/80'
              }`}
            >
              Teks Lirik Jemaat
            </span>
            <button
              type="button"
              onClick={handleCopyLyrics}
              tabIndex={isOpen ? 0 : -1}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                copied
                  ? 'bg-[#164734] text-[#FFFDF8]'
                  : darkMode
                  ? 'bg-[#D4AF65]/15 text-[#D4AF65] hover:bg-[#D4AF65]/25'
                  : 'bg-[#F5EBDD] text-[#701F32] hover:bg-[#EBDCC6]'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Lirik Tersalin' : 'Salin Lirik'}
            </button>
          </div>

          {/* Stanzas List */}
          <div className="space-y-3 sm:space-y-4">
            {song.stanzas.map((stanza, sIdx) => {
              const isChorus = Boolean(stanza.isChorus);
              return (
                <div
                  key={sIdx}
                  className={`rounded-xl p-3.5 sm:p-5 transition-colors ${
                    isChorus
                      ? darkMode
                        ? 'bg-gradient-to-br from-[#701F32]/45 to-[#4F1523]/45 border-l-4 border-[#D4AF65]'
                        : 'bg-gradient-to-br from-[#701F32]/[0.07] to-[#D4AF65]/[0.12] border-l-4 border-[#701F32]'
                      : darkMode
                      ? 'bg-[#132C22]/75 border border-[#A9D8E8]/15'
                      : 'bg-[#F5EBDD]/45 border border-[#164734]/10'
                  }`}
                >
                  {/* Stanza & Language Header */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
                    <span
                      className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        isChorus
                          ? 'bg-[#701F32] text-[#FFFDF8]'
                          : darkMode
                          ? 'bg-[#164734] text-[#A9D8E8]'
                          : 'bg-[#164734]/12 text-[#164734]'
                      }`}
                    >
                      {stanza.type}
                    </span>

                    {stanza.language && (
                      <span
                        className={`text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-md border ${
                          darkMode
                            ? 'bg-[#0B1C15] text-[#D4AF65] border-[#D4AF65]/40'
                            : 'bg-[#FFFDF8] text-[#701F32] border-[#D4AF65]'
                        }`}
                      >
                        {stanza.language}
                      </span>
                    )}

                    {stanza.repeatBadge && (
                      <span className="text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-[#D4AF65] text-[#252525]">
                        {stanza.repeatBadge}
                      </span>
                    )}
                  </div>

                  {/* Lyric Lines */}
                  <div
                    className={`${lyricSizeClass} break-words ${
                      isChorus ? 'font-semibold' : 'font-normal'
                    } ${darkMode ? 'text-[#FFFDF8]' : 'text-[#252525]'}`}
                    style={{ fontFamily: '"Times New Roman", Times, serif' }}
                  >
                    {stanza.lines.map((line, lIdx) => (
                      <p key={lIdx} className="my-0.5">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * RESPONSIVE VOTUM & INTROITUS COMPONENT (PEMIMPIN & JEMAAT)
 * ============================================================================
 */
const VotumIntroitusCard = ({ dialogue, darkMode, fontScale, onCopySuccess }) => {
  const [copied, setCopied] = useState(false);

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-[14px] sm:text-[15px] leading-[1.68]'
      : fontScale === 'lg'
      ? 'text-[17.5px] sm:text-[19.5px] leading-[1.8]'
      : 'text-[15.5px] sm:text-[17px] leading-[1.72]';

  const handleCopyVotum = () => {
    const text =
      'VOTUM DAN INTROITUS\n\n' +
      dialogue.map((d) => `${d.speaker}:\n${d.text}`).join('\n\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    onCopySuccess('Teks Votum dan Introitus berhasil disalin');
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className={`mt-3.5 sm:mt-4 rounded-2xl p-3.5 sm:p-6 border ${
        darkMode
          ? 'bg-[#0E221A]/90 border-[#D4AF65]/30'
          : 'bg-[#FFFDF8] border-[#164734]/15 shadow-sm'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-4 pb-3 border-b border-[#D4AF65]/25">
        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#D4AF65]">
          <Users className="w-4 h-4 shrink-0" />
          <span>Bacaan Responsoria</span>
        </div>
        <button
          type="button"
          onClick={handleCopyVotum}
          className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            copied
              ? 'bg-[#164734] text-[#FFFDF8]'
              : darkMode
              ? 'bg-[#D4AF65]/15 text-[#D4AF65] hover:bg-[#D4AF65]/25'
              : 'bg-[#F5EBDD] text-[#701F32] hover:bg-[#EBDCC6]'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Tersalin' : 'Salin Votum'}
        </button>
      </div>

      <div className="space-y-3 sm:space-y-3.5">
        {dialogue.map((part, idx) => {
          const isLeader = part.role === 'leader';
          const isUnison = part.role === 'unison';

          return (
            <div
              key={idx}
              className={`rounded-xl p-3.5 sm:p-4 transition-all ${
                isUnison
                  ? darkMode
                    ? 'bg-gradient-to-r from-[#701F32]/40 via-[#164734]/50 to-[#701F32]/40 border border-[#D4AF65]/60'
                    : 'bg-gradient-to-r from-[#701F32]/10 via-[#D4AF65]/15 to-[#164734]/10 border border-[#D4AF65]'
                  : isLeader
                  ? darkMode
                    ? 'bg-[#26131A]/75 border-l-4 border-[#701F32] mr-1 sm:mr-8'
                    : 'bg-[#701F32]/[0.06] border-l-4 border-[#701F32] mr-1 sm:mr-8'
                  : darkMode
                  ? 'bg-[#143226]/80 border-r-4 border-[#A9D8E8] ml-1 sm:ml-8'
                  : 'bg-[#164734]/[0.07] border-r-4 border-[#164734] ml-1 sm:ml-8'
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    isUnison
                      ? 'bg-[#D4AF65] text-[#252525]'
                      : isLeader
                      ? 'bg-[#701F32] text-[#FFFDF8]'
                      : 'bg-[#164734] text-[#FFFDF8]'
                  }`}
                >
                  {part.speaker}
                </span>
              </div>
              <p
                className={`${textSizeClass} break-words ${
                  isUnison ? 'font-semibold' : 'font-medium'
                } ${darkMode ? 'text-[#FFFDF8]' : 'text-[#252525]'}`}
              >
                {part.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  // Theme & Reading Preferences
  const [darkMode, setDarkMode] = useState(false);
  const [fontScale, setFontScale] = useState('md'); // 'sm' | 'md' | 'lg'
  const [readingMode, setReadingMode] = useState(false);
  const [candleLit, setCandleLit] = useState(true);
  const [ambientEffects, setAmbientEffects] = useState(true);

  const [hasEnteredWorship, setHasEnteredWorship] = useState(false);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [entryFallback, setEntryFallback] = useState(false);

  // Song accordions start collapsed.
  const [openSongs, setOpenSongs] = useState<Record<string, boolean>>({});

  // Songbook Quick-Jump Modal/Drawer
  const [songDrawerOpen, setSongDrawerOpen] = useState(false);

  // Scroll Progress & Back-to-Top Visibility
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Toast Feedback Message (Replaces alert/confirm)
  const [toastMsg, setToastMsg] = useState('');

  // Collect all songs across sections for the Songbook Quick-Jump Index
  const allSongs = useMemo(() => {
    const list = [];
    WORSHIP_DATA.sections.forEach((sec) => {
      sec.items.forEach((item) => {
        if (item.song) {
          list.push({
            ...item.song,
            sectionId: sec.id,
            sectionCode: sec.code,
            orderNumber: item.number
          });
        }
      });
    });
    return list;
  }, []);

  // Track reading progress & back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
      setShowScrollTop(scrollTop > 480);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2600);
  };

  const toggleSong = (songId) => {
    setOpenSongs((prev) => ({ ...prev, [songId]: !prev[songId] }));
  };

  const enterWorship = () => {
    const showWorship = () => {
      setHasEnteredWorship(true);
      setActiveTab(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };

    if (typeof transitionDocument.startViewTransition === 'function') {
      transitionDocument.startViewTransition(() => flushSync(showWorship));
    } else {
      setEntryFallback(true);
      showWorship();
    }
  };

  const navigateToSection = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleJumpToSong = (songEntry) => {
    setSongDrawerOpen(false);
    setTimeout(() => {
      const el = document.getElementById(songEntry.id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 110;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 120);
  };

  const toggleReadingMode = () => {
    const next = !readingMode;
    setReadingMode(next);
    if (next && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!next && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    showToast(next ? 'Mode Baca Fokus diaktifkan' : 'Mode Tampilan Penuh dipulihkan');
  };

  // Sections currently displayed based on activeTab
  const visibleSections = useMemo(() => {
    return WORSHIP_DATA.sections.filter((s) => s.id === activeTab);
  }, [activeTab]);

  const currentSectionSongs = useMemo(
    () => allSongs.filter((song) => song.sectionId === activeTab),
    [allSongs, activeTab]
  );

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 selection:bg-[#D4AF65] selection:text-[#252525] ${
        darkMode ? 'bg-[#0B1C15] text-[#F5EBDD]' : 'bg-[#F5EBDD] text-[#252525]'
      } ${entryFallback ? 'worship-entry-fallback' : ''}`}
    >
      {/* Global Snowfall & Sparkling Light Particles Across All Sections */}
      {ambientEffects && (
        <ChristmasAmbientParticles darkMode={darkMode} readingMode={readingMode} />
      )}

      {/* Embedded Editorial Fonts & Gentle Christmas Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .font-display {
          font-family: 'Cinzel', 'Cormorant Garamond', Georgia, serif;
        }
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.52; transform: scale(1); }
          50% { opacity: 0.82; transform: scale(1.03); }
        }
        @keyframes twinkleStar {
          0%, 100% { opacity: 0.35; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.35); }
        }
        @keyframes shootingStar {
          0% {
            opacity: 0;
            transform: translate3d(0, 0, 0) rotate(28deg) scaleX(0.3);
          }
          8% {
            opacity: 0.95;
            transform: translate3d(45px, 24px, 0) rotate(28deg) scaleX(1);
          }
          22% {
            opacity: 0;
            transform: translate3d(210px, 112px, 0) rotate(28deg) scaleX(0.2);
          }
          100% {
            opacity: 0;
            transform: translate3d(210px, 112px, 0) rotate(28deg) scaleX(0.2);
          }
        }
        @keyframes swaySlow {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(6px); }
        }
        @keyframes ornamentSwing {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes haloPulse {
          0%, 100% { transform: scale(0.95); opacity: 0.72; }
          50% { transform: scale(1.12); opacity: 1; }
        }
        @keyframes floatSpark {
          0% { transform: translateY(0px) scale(1); opacity: 0.9; }
          100% { transform: translateY(-14px) scale(0.3); opacity: 0; }
        }
        @keyframes shimmerSweep {
          0% { transform: translateX(-120%) skewX(-18deg); }
          55%, 100% { transform: translateX(220%) skewX(-18deg); }
        }
        @keyframes flickerCandle {
          0%, 100% { transform: scale(1) rotate(-1.5deg); opacity: 0.95; }
          50% { transform: scale(1.08) rotate(1.8deg); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .shooting-star {
          position: absolute;
          width: 110px;
          height: 2px;
          background: linear-gradient(90deg, rgba(255,253,248,0) 0%, rgba(169,216,232,0.7) 55%, #FFFDF8 100%);
          border-radius: 999px;
          filter: drop-shadow(0 0 6px #D4AF65);
          opacity: 0;
          animation: shootingStar 11s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulseSlow 6s ease-in-out infinite;
        }
        .animate-twinkle {
          animation: twinkleStar 3.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .animate-sway-slow {
          animation: swaySlow 9s ease-in-out infinite;
        }
        .animate-ornament-swing {
          animation: ornamentSwing 4.2s ease-in-out infinite;
        }
        .animate-halo-pulse {
          animation: haloPulse 3.2s ease-in-out infinite;
        }
        .animate-float-spark {
          animation: floatSpark 2.4s ease-out infinite;
        }
        .animate-shimmer-sweep {
          animation: shimmerSweep 4.8s ease-in-out infinite;
        }
        .animate-candle {
          animation: flickerCandle 2.6s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.35s ease-out forwards;
        }
        .view-transition-worship-entry {
          view-transition-name: worship-entry;
        }
        .view-transition-worship-content {
          view-transition-name: worship-content;
        }
        ::view-transition-group(worship-entry),
        ::view-transition-group(worship-content) {
          animation-duration: 700ms;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes worshipEntryFallback {
          from {
            opacity: 0;
            transform: scale(0.94);
            clip-path: inset(5% 6% round 28px);
          }
          to {
            opacity: 1;
            transform: scale(1);
            clip-path: inset(0 round 0);
          }
        }
        .worship-entry-fallback nav,
        .worship-entry-fallback main {
          animation: worshipEntryFallback 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (prefers-reduced-motion: reduce) {
          ::view-transition-group(worship-entry),
          ::view-transition-group(worship-content) {
            animation-duration: 1ms;
          }
          .worship-entry-fallback nav,
          .worship-entry-fallback main {
            animation: none;
          }
        }
      `}</style>

      {/* ====================================================================
          TOP READING PROGRESS BAR
      ==================================================================== */}
      <div
        className="fixed top-0 left-0 right-0 h-1.5 z-50 bg-black/20 backdrop-blur-xs"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progres membaca tata ibadah"
      >
        <div
          className="h-full transition-all duration-150"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #701F32 0%, #D4AF65 55%, #A9D8E8 100%)'
          }}
        />
      </div>

      {/* ====================================================================
          1. HERO SECTION — CHRISTMAS WELCOME (Hidden in Distraction-Free Mode)
      ==================================================================== */}
      {!readingMode && !hasEnteredWorship && (
        <header className="view-transition-worship-entry relative min-h-[100svh] sm:min-h-[92vh] flex flex-col justify-between text-[#FFFDF8] overflow-hidden">
          <HeroForestBackdrop />

          {/* Top Editorial Bar (Responsive for 320px+ Universal Mobile Screens) */}
          <div className="relative z-10 max-w-6xl mx-auto w-full px-3.5 sm:px-6 pt-5 sm:pt-7 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#FFFDF8]/10 border border-[#D4AF65]/35 backdrop-blur-md text-[10px] sm:text-xs tracking-wider text-[#F5EBDD] min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF65] shrink-0" />
              <span className="truncate">
                <span className="sm:hidden">WORSHIP BOOK 2026</span>
                <span className="hidden sm:inline">DIGITAL CHRISTMAS WORSHIP BOOK</span>
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const next = !ambientEffects;
                  setAmbientEffects(next);
                  showToast(
                    next
                      ? 'Efek salju & kilauan cahaya diaktifkan'
                      : 'Efek salju & kilauan cahaya dijeda'
                  );
                }}
                aria-label="Aktifkan atau jeda efek salju dan kilauan cahaya"
                title={
                  ambientEffects
                    ? 'Jeda Efek Salju & Kilau Cahaya'
                    : 'Aktifkan Efek Salju & Kilau Cahaya'
                }
                className={`w-9 h-9 sm:w-auto sm:h-auto sm:p-2 flex items-center justify-center rounded-full border backdrop-blur-md transition-all ${
                  ambientEffects
                    ? 'bg-[#A9D8E8]/20 border-[#A9D8E8]/60 text-[#A9D8E8] shadow-[0_0_15px_rgba(169,216,232,0.3)]'
                    : 'bg-[#FFFDF8]/10 border-[#FFFDF8]/25 text-[#FFFDF8]/60'
                }`}
              >
                <Snowflake className={`w-4 h-4 ${ambientEffects ? 'animate-spin' : ''}`} style={{ animationDuration: '14s' }} />
              </button>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Ubah mode gelap atau terang"
                className="w-9 h-9 sm:w-auto sm:h-auto sm:p-2 flex items-center justify-center rounded-full bg-[#FFFDF8]/12 hover:bg-[#FFFDF8]/20 border border-[#D4AF65]/35 text-[#D4AF65] backdrop-blur-md transition-all"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Center Hero Typography & Crest */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center flex flex-col items-center">
            {/* Faculty of Forestry Emblem */}
            <div className="mb-4 sm:mb-5 p-1.5 sm:p-2 rounded-full bg-[#164734]/45 border border-[#D4AF65]/45 shadow-[0_0_50px_rgba(169,216,232,0.28)] backdrop-blur-xs animate-pulse-slow">
              <ForestryCrestLogo className="w-16 h-16 sm:w-24 sm:h-24" />
            </div>

            {/* Institution Header */}
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.16em] sm:tracking-[0.26em] uppercase text-[#A9D8E8] mb-2.5 sm:mb-3 px-2 leading-relaxed">
              {WORSHIP_DATA.eventInfo.institution}
            </p>

            {/* Decorative Gold Hairline */}
            <div className="flex items-center justify-center gap-3 mb-4 sm:mb-5 w-full max-w-[220px] sm:max-w-xs">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF65]" />
              <span className="w-2 h-2 rotate-45 bg-[#D4AF65]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF65]" />
            </div>

            {/* Main Theme Title (Fluid Universal Mobile Scaling) */}
            <h1
              className="font-display text-[2rem] sm:text-6xl md:text-7xl font-bold tracking-[0.08em] sm:tracking-wider text-[#FFFDF8] leading-[1.15]"
              style={{
                textShadow: '0 4px 32px rgba(169, 216, 232, 0.38), 0 2px 10px rgba(0,0,0,0.45)'
              }}
            >
              {WORSHIP_DATA.eventInfo.themeMain}
            </h1>

            <p className="font-display text-lg sm:text-3xl md:text-4xl font-semibold tracking-[0.14em] sm:tracking-[0.18em] text-[#D4AF65] mt-1.5 sm:mt-2">
              {WORSHIP_DATA.eventInfo.themeSub}
            </p>

            {/* Scripture Reference Pill */}
            <div className="mt-4 sm:mt-5 inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 rounded-full bg-[#701F32]/75 border border-[#D4AF65]/60 shadow-md">
              <BookOpen className="w-4 h-4 text-[#D4AF65] shrink-0" />
              <span className="font-serif italic text-base sm:text-xl font-semibold tracking-wide text-[#FFFDF8]">
                {WORSHIP_DATA.eventInfo.verseRef}
              </span>
            </div>

            {/* Subtema Quote */}
            <p className="mt-5 sm:mt-6 max-w-2xl font-serif italic text-[17px] sm:text-xl md:text-2xl text-[#F5EBDD]/95 leading-relaxed px-1 sm:px-2">
              “{WORSHIP_DATA.eventInfo.subtheme}”
            </p>

            {/* Event Name & Date Card */}
            <div className="mt-5 sm:mt-7 inline-flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#0D271D]/70 border border-[#A9D8E8]/30 backdrop-blur-md text-xs sm:text-sm max-w-full">
              <span className="font-semibold text-[#FFFDF8] text-center">
                {WORSHIP_DATA.eventInfo.title}
              </span>
              <span className="hidden sm:inline text-[#D4AF65]">•</span>
              <span className="inline-flex items-center gap-1.5 text-[#A9D8E8] font-medium">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF65] shrink-0" />
                {WORSHIP_DATA.eventInfo.date}
              </span>
            </div>

            {/* Primary CTA Buttons (Ergonomic Mobile Thumb Targets) */}
            <div className="mt-7 sm:mt-9 flex items-center justify-center w-full max-w-xs sm:w-auto">
              <button
                type="button"
                onClick={enterWorship}
                className="relative overflow-hidden w-full sm:w-auto min-h-[48px] px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.16em] text-[#FFFDF8] shadow-[0_10px_30px_rgba(112,31,50,0.55)] hover:shadow-[0_12px_36px_rgba(212,175,101,0.45)] transition-all duration-300 transform hover:-translate-y-0.5 border border-[#D4AF65]"
                style={{
                  background: 'linear-gradient(135deg, #701F32 0%, #8D273F 50%, #701F32 100%)'
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFFDF8]/30 to-transparent animate-shimmer-sweep"
                />
                <span className="relative z-10">Masuk</span>
              </button>
            </div>
          </div>

          {/* Bottom Hero Tagline */}
          <div className="relative z-10 pb-6 sm:pb-8 text-center px-4">
            <p className="text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#A9D8E8]/90 font-medium">
              {WORSHIP_DATA.eventInfo.tagline}
            </p>
          </div>
        </header>
      )}

      {/* ====================================================================
          2. WELCOME MESSAGE SECTION
      ==================================================================== */}
      {!readingMode && !hasEnteredWorship && (
        <section
          aria-labelledby="welcome-heading"
          className="view-transition-worship-content relative py-10 sm:py-20 px-3.5 sm:px-6"
        >
          <div className="max-w-4xl mx-auto">
            <div
              className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-12 border transition-colors ${
                darkMode
                  ? 'bg-gradient-to-br from-[#122920] via-[#152E24] to-[#1E1419] border-[#D4AF65]/35 shadow-2xl'
                  : 'bg-[#FFFDF8] border-[#D4AF65]/55 shadow-[0_18px_50px_rgba(22,71,52,0.08)]'
              }`}
            >
              {/* Decorative Botanical & Star Corner Accents */}
              <div className="flex items-center justify-center gap-2 mb-4 sm:mb-5 text-center">
                <Leaf className="w-4 h-4 text-[#164734] dark:text-[#A9D8E8] shrink-0" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#D4AF65]">
                  Kata Sambutan & Ucapan Selamat Datang
                </span>
                <Sparkles className="w-4 h-4 text-[#D4AF65] shrink-0" />
              </div>

              <h2
                id="welcome-heading"
                className={`font-serif text-2xl sm:text-4xl font-bold text-center mb-5 sm:mb-6 leading-snug ${
                  darkMode ? 'text-[#FFFDF8]' : 'text-[#701F32]'
                }`}
              >
                Damai & Terang Natal Menyertai Kita Semua
              </h2>

              <div
                className={`space-y-3.5 sm:space-y-4 text-center max-w-2xl mx-auto text-[15px] sm:text-lg leading-relaxed ${
                  darkMode ? 'text-[#F5EBDD]/90' : 'text-[#252525]/90'
                }`}
              >
                {WORSHIP_DATA.eventInfo.welcomeMessage.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#D4AF65]/30 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 text-center">
                <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider uppercase bg-[#164734] text-[#FFFDF8]">
                  <Leaf className="w-3.5 h-3.5 text-[#A9D8E8] shrink-0" />
                  Paperless Christmas Initiative
                </span>
                <span
                  className={`text-xs sm:text-sm font-serif italic ${
                    darkMode ? 'text-[#A9D8E8]' : 'text-[#164734]'
                  }`}
                >
                  “{WORSHIP_DATA.eventInfo.tagline}”
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          3. STICKY WORSHIP NAVIGATION & READING CONTROLS
      ==================================================================== */}
      {hasEnteredWorship && (
      <nav
        className={`view-transition-worship-entry sticky top-1.5 z-40 border-y backdrop-blur-md transition-colors ${
          darkMode
            ? 'bg-[#0B1C15]/92 border-[#D4AF65]/30 shadow-[0_8px_28px_rgba(0,0,0,0.45)]'
            : 'bg-[#FFFDF8]/92 border-[#701F32]/15 shadow-[0_8px_24px_rgba(37,37,37,0.06)]'
        }`}
        aria-label="Navigasi Bagian Tata Ibadah"
      >
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
            {/* Section Switcher Pills (Smooth Horizontal Scroll on Compact Phones) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0 no-scrollbar">
              {WORSHIP_DATA.sections.map((sec) => {
                const isActive = activeTab === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => navigateToSection(sec.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                      isActive
                        ? 'bg-[#164734] text-[#FFFDF8] shadow-sm ring-1 ring-[#D4AF65]'
                        : darkMode
                        ? 'text-[#F5EBDD]/80 hover:bg-[#164734]/50'
                        : 'text-[#252525]/80 hover:bg-[#F5EBDD]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-extrabold shrink-0 ${
                        isActive
                          ? 'bg-[#D4AF65] text-[#252525]'
                          : darkMode
                          ? 'bg-[#FFFDF8]/10 text-[#A9D8E8]'
                          : 'bg-[#701F32]/10 text-[#701F32]'
                      }`}
                    >
                      {sec.code}
                    </span>
                    <span>{sec.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Utility Controls: Fits Comfortably on 320px+ Phones */}
            <div className="flex items-center justify-between lg:justify-end gap-1.5 sm:gap-2">
              {/* Songbook Quick Jump */}
              {currentSectionSongs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSongDrawerOpen(true)}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    darkMode
                      ? 'bg-[#701F32]/70 hover:bg-[#701F32] text-[#FFFDF8] border border-[#D4AF65]/40'
                      : 'bg-[#701F32] hover:bg-[#5A1828] text-[#FFFDF8]'
                  }`}
                  title="Daftar Lagu & Lompat Cepat"
                >
                  <ListMusic className="w-3.5 h-3.5 text-[#D4AF65] shrink-0" />
                  <span>
                    <span className="sm:hidden">Lagu ({currentSectionSongs.length})</span>
                    <span className="hidden sm:inline">
                      Daftar Lagu ({currentSectionSongs.length})
                    </span>
                  </span>
                </button>
              )}

              <div className="flex items-center gap-1 sm:gap-1.5">
                {/* Font Size Control */}
                <div
                  className={`inline-flex items-center rounded-xl p-0.5 border ${
                    darkMode
                      ? 'bg-[#122920] border-[#D4AF65]/25'
                      : 'bg-[#F5EBDD] border-[#701F32]/15'
                  }`}
                  role="group"
                  aria-label="Ukuran huruf lirik"
                >
                  {[
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' }
                  ].map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => setFontScale(sz.id)}
                      className={`min-w-[30px] sm:min-w-[34px] min-h-[32px] px-1.5 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
                        fontScale === sz.id
                          ? 'bg-[#D4AF65] text-[#252525]'
                          : darkMode
                          ? 'text-[#F5EBDD]/75 hover:text-[#FFFDF8]'
                          : 'text-[#252525]/75 hover:text-[#252525]'
                      }`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>

                {/* Focus / Fullscreen Reading Mode */}
                <button
                  type="button"
                  onClick={toggleReadingMode}
                  className={`w-[36px] h-[36px] flex items-center justify-center rounded-xl border transition-all ${
                    readingMode
                      ? 'bg-[#D4AF65] text-[#252525] border-[#D4AF65]'
                      : darkMode
                      ? 'bg-[#122920] border-[#D4AF65]/25 text-[#A9D8E8] hover:bg-[#164734]'
                      : 'bg-[#F5EBDD] border-[#701F32]/15 text-[#164734] hover:bg-[#EBDCC6]'
                  }`}
                  title={readingMode ? 'Keluar Mode Baca Fokus' : 'Mode Baca Fokus'}
                  aria-label="Mode Baca Fokus"
                >
                  {readingMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>

                {/* Ambient Snow & Light Sparkles Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !ambientEffects;
                    setAmbientEffects(next);
                    showToast(
                      next
                        ? 'Efek salju & kilauan cahaya diaktifkan'
                        : 'Efek salju & kilauan cahaya dijeda'
                    );
                  }}
                  className={`w-[36px] h-[36px] flex items-center justify-center rounded-xl border transition-all ${
                    ambientEffects
                      ? darkMode
                        ? 'bg-[#164734] border-[#A9D8E8]/50 text-[#A9D8E8]'
                        : 'bg-[#164734]/12 border-[#164734]/30 text-[#164734]'
                      : darkMode
                      ? 'bg-[#122920] border-[#D4AF65]/25 text-[#F5EBDD]/50'
                      : 'bg-[#F5EBDD] border-[#701F32]/15 text-[#252525]/45'
                  }`}
                  title={
                    ambientEffects
                      ? 'Jeda Efek Salju & Kilau Cahaya'
                      : 'Aktifkan Efek Salju & Kilau Cahaya'
                  }
                  aria-label="Efek Salju dan Kilauan Cahaya"
                >
                  <Snowflake className="w-4 h-4" />
                </button>

                {/* Dark / Light Sanctuary Mode */}
                <button
                  type="button"
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-[36px] h-[36px] flex items-center justify-center rounded-xl border transition-all ${
                    darkMode
                      ? 'bg-[#122920] border-[#D4AF65]/35 text-[#D4AF65] hover:bg-[#164734]'
                      : 'bg-[#F5EBDD] border-[#701F32]/15 text-[#701F32] hover:bg-[#EBDCC6]'
                  }`}
                  title={darkMode ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
                  aria-label="Ubah Tema Gelap atau Terang"
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      )}

      {/* ====================================================================
          4, 5, 6. MAIN LITURGY CONTENT (BAGIAN A, B, C)
      ==================================================================== */}
      {hasEnteredWorship && (
      <main className="view-transition-worship-content max-w-4xl mx-auto px-3.5 sm:px-6 py-8 sm:py-14">
        {activeTab && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF65]">
              Susunan Acara & Liturgi Resmi
            </p>
            <p
              className={`text-xs sm:text-sm mt-0.5 ${
                darkMode ? 'text-[#F5EBDD]/70' : 'text-[#252525]/70'
              }`}
            >
              Ketuk judul lagu untuk membuka atau menutup lirik pujian.
            </p>
          </div>

        </div>
        )}

        {/* Render Active Sections */}
        {activeTab ? (
        <div className="space-y-10 sm:space-y-14">
          {visibleSections.map((section, sectionIdx) => (
            <React.Fragment key={section.id}>
              {sectionIdx > 0 && <ChristmasSectionDivider darkMode={darkMode} />}
              <section
                id={section.id}
                aria-labelledby={`heading-${section.id}`}
                className="animate-fadeIn"
              >
                {/* Section Banner Header with Hanging Christmas Star Ornament */}
                <div
                  className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-5 sm:mb-7 text-[#FFFDF8] relative overflow-hidden shadow-lg"
                  style={{
                    background:
                      section.code === 'A'
                        ? 'linear-gradient(135deg, #164734 0%, #1F5E45 100%)'
                        : section.code === 'B'
                        ? 'linear-gradient(135deg, #701F32 0%, #4E1422 55%, #164734 100%)'
                        : 'linear-gradient(135deg, #164734 0%, #701F32 100%)'
                  }}
                >
                  {/* Decorative Swinging Star Ornament on Top-Right of Banner */}
                  <div
                    className="hidden sm:flex flex-col items-center absolute top-0 right-8 pointer-events-none select-none animate-ornament-swing origin-top"
                    aria-hidden="true"
                  >
                    <span className="w-px h-7 bg-[#D4AF65]/70" />
                    <Star className="w-5 h-5 text-[#D4AF65] fill-[#D4AF65]/40 drop-shadow-[0_0_8px_rgba(212,175,101,0.8)]" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pr-0 sm:pr-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF8]/15 border border-[#D4AF65]/50 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#D4AF65]">
                        Bagian {section.code}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A9D8E8]">
                        <Mic className="w-3.5 h-3.5 shrink-0" />
                        {section.leader}
                      </span>
                    </div>

                    <h2
                      id={`heading-${section.id}`}
                      className="font-serif text-xl sm:text-3xl md:text-4xl font-bold text-[#FFFDF8] mt-1 leading-snug"
                    >
                      {section.title}
                    </h2>
                    <p className="text-xs sm:text-base text-[#F5EBDD]/85 mt-2 max-w-2xl leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </div>

                {/* Section Items List (Full-Width Content Flow for Maximum Mobile Lyric Readability) */}
                <div className="space-y-3.5 sm:space-y-4">
                  {section.items.map((item) => {
                    const isCandleItem = Boolean(item.isCandleMoment);

                    return (
                      <article
                        key={item.id}
                        className={`rounded-2xl p-4 sm:p-6 border transition-all duration-300 ${
                          isCandleItem && candleLit
                            ? darkMode
                              ? 'bg-gradient-to-br from-[#231914] via-[#1A291F] to-[#12241C] border-[#D4AF65]/75 shadow-[0_0_40px_rgba(212,175,101,0.22)]'
                              : 'bg-gradient-to-br from-[#FFFDF8] via-[#FDF5E6] to-[#FFFDF8] border-[#D4AF65] shadow-[0_12px_36px_rgba(212,175,101,0.22)]'
                            : darkMode
                            ? 'bg-[#12261E] border-[#D4AF65]/20 hover:border-[#D4AF65]/40'
                            : 'bg-[#FFFDF8] border-[#252525]/10 hover:border-[#701F32]/25 shadow-xs'
                        }`}
                      >
                        {/* Item Header Row: Number Badge + Title Side-by-Side */}
                        <div className="flex items-start gap-3 sm:gap-3.5">
                          <div
                            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-display font-bold text-xs sm:text-base shrink-0 mt-0.5 ${
                              isCandleItem
                                ? 'bg-[#D4AF65] text-[#252525] shadow-md'
                                : section.code === 'B'
                                ? 'bg-[#701F32] text-[#FFFDF8]'
                                : 'bg-[#164734] text-[#FFFDF8]'
                            }`}
                          >
                            {item.number}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3
                                className={`font-serif text-lg sm:text-2xl font-bold leading-snug break-words ${
                                  darkMode ? 'text-[#FFFDF8]' : 'text-[#252525]'
                                }`}
                              >
                                {item.title}
                              </h3>

                              {/* Interactive Candle Glow Toggle on Item B.11 */}
                              {isCandleItem && (
                                <button
                                  type="button"
                                  onClick={() => setCandleLit(!candleLit)}
                                  className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                    candleLit
                                      ? 'bg-[#D4AF65] text-[#252525] shadow-sm'
                                      : darkMode
                                      ? 'bg-[#164734] text-[#F5EBDD]'
                                      : 'bg-[#F5EBDD] text-[#701F32]'
                                  }`}
                                >
                                  <Flame
                                    className={`w-3.5 h-3.5 ${
                                      candleLit ? 'animate-candle text-[#701F32]' : ''
                                    }`}
                                  />
                                  <span>{candleLit ? 'Lilin Menyala' : 'Nyalakan Lilin'}</span>
                                </button>
                              )}
                            </div>

                            {/* Performer / Petugas Pill */}
                            {item.performer && (
                              <div className="mt-2">
                                <span
                                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                                    darkMode
                                      ? 'bg-[#A9D8E8]/15 text-[#A9D8E8]'
                                      : 'bg-[#164734]/10 text-[#164734]'
                                  }`}
                                >
                                  <Users className="w-3.5 h-3.5 shrink-0" />
                                  <span>{item.performer}</span>
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Full-Width Body Area (Reclaims Horizontal Width on Mobile Screens) */}
                        <div className="mt-2.5 sm:mt-3">
                          {/* Animated Candle Illustration + Liturgical Note for Penyalaan Lilin */}
                          {isCandleItem ? (
                            <div
                              className={`p-3.5 rounded-2xl border flex flex-col xs:flex-row items-center gap-3.5 text-center xs:text-left ${
                                darkMode
                                  ? 'bg-[#0E2019]/80 border-[#D4AF65]/30'
                                  : 'bg-[#F5EBDD]/60 border-[#D4AF65]/50'
                              }`}
                            >
                              <AnimatedChristmasCandle lit={candleLit} />
                              {item.note && (
                                <p
                                  className={`text-xs sm:text-sm leading-relaxed ${
                                    darkMode ? 'text-[#F5EBDD]/85' : 'text-[#252525]/85'
                                  }`}
                                >
                                  {item.note}
                                </p>
                              )}
                            </div>
                          ) : (
                            item.note && (
                              <p
                                className={`text-xs sm:text-sm leading-relaxed ${
                                  darkMode ? 'text-[#F5EBDD]/75' : 'text-[#252525]/75'
                                }`}
                              >
                                {item.note}
                              </p>
                            )
                          )}

                          {/* Kata Sambutan Speakers List (Item A.4) */}
                          {item.speakers && (
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {item.speakers.map((sp, spIdx) => (
                                <div
                                  key={spIdx}
                                  className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                                    darkMode
                                      ? 'bg-[#0E2019] border-[#D4AF65]/20'
                                      : 'bg-[#F5EBDD]/60 border-[#164734]/12'
                                  }`}
                                >
                                  <span className="text-xs font-bold text-[#D4AF65] mt-0.5 shrink-0">
                                    {sp.code}
                                  </span>
                                  <div className="text-sm min-w-0">
                                    <p
                                      className={`font-semibold break-words ${
                                        darkMode ? 'text-[#FFFDF8]' : 'text-[#252525]'
                                      }`}
                                    >
                                      {sp.role}
                                    </p>
                                    {sp.name && (
                                      <p
                                        className={`text-xs font-medium mt-0.5 ${
                                          darkMode ? 'text-[#A9D8E8]' : 'text-[#701F32]'
                                        }`}
                                      >
                                        {sp.name}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Sub-items List (Item B.22 Doa & Penutup) */}
                          {item.subItems && (
                            <ul className="mt-3 space-y-2">
                              {item.subItems.map((sub, subIdx) => (
                                <li
                                  key={subIdx}
                                  className={`flex items-center gap-2.5 text-sm sm:text-base font-medium px-3.5 py-2.5 rounded-xl ${
                                    darkMode
                                      ? 'bg-[#0E2019] text-[#F5EBDD]'
                                      : 'bg-[#F5EBDD]/70 text-[#252525]'
                                  }`}
                                >
                                  <span className="w-2 h-2 rounded-full bg-[#D4AF65] shrink-0" />
                                  <span>{sub}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Choir Groups List (Items B.12 & B.18) */}
                          {item.choirs && (
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                              {item.choirs.map((ch, cIdx) => (
                                <div
                                  key={cIdx}
                                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${
                                    darkMode
                                      ? 'bg-[#0E2019] border-[#A9D8E8]/20'
                                      : 'bg-[#F5EBDD]/60 border-[#701F32]/15'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <p
                                      className={`text-xs font-medium ${
                                        darkMode ? 'text-[#F5EBDD]/75' : 'text-[#252525]/70'
                                      }`}
                                    >
                                      {ch.label}
                                    </p>
                                    <p
                                      className={`font-serif text-lg font-bold ${
                                        darkMode ? 'text-[#A9D8E8]' : 'text-[#701F32]'
                                      }`}
                                    >
                                      {ch.group}
                                    </p>
                                  </div>
                                  <Award className="w-5 h-5 text-[#D4AF65] shrink-0" />
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Responsive Votum & Introitus (Item B.3) */}
                          {item.dialogue && (
                            <VotumIntroitusCard
                              dialogue={item.dialogue}
                              darkMode={darkMode}
                              fontScale={fontScale}
                              onCopySuccess={showToast}
                            />
                          )}

                          {/* Collapsible Songbook Card */}
                          {item.song && (
                            <SongCard
                              song={item.song}
                              isOpen={Boolean(openSongs[item.song.id])}
                              onToggle={() => toggleSong(item.song.id)}
                              darkMode={darkMode}
                              fontScale={fontScale}
                              onCopySuccess={showToast}
                            />
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>

              </section>
            </React.Fragment>
          ))}
        </div>
        ) : (
          <div
            role="status"
            className={`rounded-2xl border p-6 sm:p-8 text-center text-sm sm:text-base ${
              darkMode
                ? 'bg-[#122920] border-[#D4AF65]/30 text-[#F5EBDD]/85'
                : 'bg-[#FFFDF8] border-[#D4AF65]/50 text-[#252525]/80'
            }`}
          >
            Pilih tab Pra-Ibadah, Ibadah Natal, atau Pasca-Ibadah untuk membuka bagian tata ibadah.
          </div>
        )}
      </main>
      )}

      {/* ====================================================================
          E. ENVIRONMENTAL COMMITMENT SECTION
      ==================================================================== */}
      {hasEnteredWorship && !readingMode && (
        <section
          aria-labelledby="eco-commitment-heading"
          className="py-12 sm:py-24 px-3.5 sm:px-6 relative overflow-hidden"
        >
          <div className="max-w-5xl mx-auto">
            <div
              className="rounded-2xl sm:rounded-3xl p-6 sm:p-12 md:p-14 text-[#FFFDF8] relative overflow-hidden border border-[#D4AF65]/45 shadow-2xl"
              style={{
                background:
                  'linear-gradient(145deg, #164734 0%, #0F3325 55%, #3B1723 100%)'
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                {/* Illustration Column */}
                <div className="lg:col-span-5 flex justify-center">
                  <EnvironmentalForestIllustration />
                </div>

                {/* Copy Column */}
                <div className="lg:col-span-7 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#A9D8E8]/15 border border-[#A9D8E8]/35 text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[#A9D8E8] mb-4">
                    <Leaf className="w-3.5 h-3.5 shrink-0" />
                    <span>Forestry Stewardship • Fakultas Kehutanan USU</span>
                  </div>

                  <h2
                    id="eco-commitment-heading"
                    className="font-display text-2xl sm:text-4xl font-bold text-[#FFFDF8] leading-tight"
                  >
                    Celebrate Christmas,{' '}
                    <span className="text-[#D4AF65] block sm:inline">Care for the Earth.</span>
                  </h2>

                  <div className="mt-4 sm:mt-5 space-y-3.5 sm:space-y-4 text-[15px] sm:text-lg text-[#F5EBDD]/90 leading-relaxed">
                    <p>
                      Terang Kristus mengajarkan kita untuk membawa kasih dan menjadi berkat bagi
                      sesama. Sebagai bagian dari Fakultas Kehutanan, kami percaya bahwa kepedulian
                      terhadap lingkungan dapat dimulai dari langkah-langkah sederhana.
                    </p>
                    <p>
                      Melalui tata ibadah digital ini, kami memilih untuk mengurangi penggunaan
                      kertas sekali pakai dalam perayaan Natal.
                    </p>
                  </div>

                  <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                    <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FFFDF8]/10 border border-[#D4AF65]/35 text-xs font-semibold text-[#F5EBDD]">
                      <Heart className="w-3.5 h-3.5 text-[#D4AF65]" />
                      Share His Love
                    </span>
                    <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FFFDF8]/10 border border-[#A9D8E8]/35 text-xs font-semibold text-[#A9D8E8]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Embrace the Light
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          F. FOOTER (With Mobile Safe-Area Bottom Padding)
      ==================================================================== */}
      {hasEnteredWorship && !readingMode && (
        <footer
          className="text-[#F5EBDD] pt-12 sm:pt-14 pb-[calc(3rem+env(safe-area-inset-bottom))] px-4 sm:px-6 border-t border-[#D4AF65]/35"
          style={{
            background: 'linear-gradient(180deg, #0D261C 0%, #081812 100%)'
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <FooterPineOrnament />

            <h2 className="font-display text-lg sm:text-2xl font-bold tracking-wider text-[#FFFDF8] mt-4">
              Natal Fakultas Kehutanan USU 2026
            </h2>

            <p className="font-serif italic text-lg sm:text-2xl text-[#D4AF65] mt-2">
              “Shine His Light, Share His Love.”
            </p>

            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#A9D8E8] mt-2">
              Yohanes 8:12
            </p>

            <div className="my-6 sm:my-7 h-px max-w-xs mx-auto bg-gradient-to-r from-transparent via-[#D4AF65]/50 to-transparent" />

            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#FFFDF8]">
              Faculty of Forestry
            </p>
            <p className="text-xs sm:text-sm tracking-[0.16em] uppercase text-[#F5EBDD]/75 mt-1">
              Universitas Sumatera Utara
            </p>

            <p className="text-[11px] text-[#A9D8E8]/65 mt-5 sm:mt-6">
              Digital Christmas Worship Book • Rabu, 16 Desember 2026
            </p>
            <p className="text-[11px] text-[#A9D8E8]/65 mt-1">
              created by: Wilson Lase
            </p>
          </div>
        </footer>
      )}

      {/* ====================================================================
          FLOATING "KEMBALI KE ATAS" BUTTON (Safe-Area Aware)
      ==================================================================== */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-[#701F32] hover:bg-[#581626] text-[#FFFDF8] border border-[#D4AF65]/70 shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 text-xs font-bold"
        >
          <ArrowUp className="w-4 h-4 text-[#D4AF65]" />
          <span className="hidden sm:inline">Kembali ke Atas</span>
        </button>
      )}

      {/* ====================================================================
          SONGBOOK QUICK-JUMP DRAWER / MODAL (Mobile Bottom-Sheet Ready)
      ==================================================================== */}
      {songDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-0 sm:p-4 animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="songbook-drawer-title"
          onClick={() => setSongDrawerOpen(false)}
        >
          <div
            className={`w-full sm:max-w-lg max-h-[82svh] sm:max-h-[85vh] flex flex-col rounded-t-3xl sm:rounded-3xl border shadow-2xl overflow-hidden pb-[env(safe-area-inset-bottom)] ${
              darkMode
                ? 'bg-[#0F241C] border-[#D4AF65]/40 text-[#FFFDF8]'
                : 'bg-[#FFFDF8] border-[#701F32]/20 text-[#252525]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Mobile Bottom-Sheet Drag Indicator */}
            <div
              className="px-5 sm:px-6 pt-3 pb-4 sm:py-5 text-[#FFFDF8]"
              style={{
                background: 'linear-gradient(135deg, #701F32 0%, #164734 100%)'
              }}
            >
              <div className="w-10 h-1 rounded-full bg-white/30 mx-auto mb-3 sm:hidden" />
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#D4AF65]">
                    Navigasi Cepat Pujian
                  </p>
                  <h3 id="songbook-drawer-title" className="font-serif text-xl sm:text-2xl font-bold">
                    Daftar Lagu Tata Ibadah
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSongDrawerOpen(false)}
                  aria-label="Tutup daftar lagu"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-[#FFFDF8] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Song Index List */}
            <div className="p-3.5 sm:p-5 overflow-y-auto space-y-2">
              {currentSectionSongs.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleJumpToSong(s)}
                  className={`w-full min-h-[54px] text-left p-3 sm:p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                    darkMode
                      ? 'bg-[#142E24] border-[#D4AF65]/20 hover:border-[#D4AF65]'
                      : 'bg-[#F5EBDD]/60 border-[#701F32]/12 hover:bg-[#F5EBDD] hover:border-[#701F32]/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-[#701F32] text-[#FFFDF8] text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF65]">
                          Bagian {s.sectionCode}.{s.orderNumber}
                        </span>
                        {s.hymnCode && (
                          <span className="text-[11px] font-semibold px-2 py-0.2 rounded bg-[#164734]/15 text-[#164734] dark:text-[#A9D8E8]">
                            {s.hymnCode}
                          </span>
                        )}
                      </div>
                      <p className="font-serif text-base sm:text-lg font-bold truncate">{s.title}</p>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-[#D4AF65] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SUBTLE TOAST NOTIFICATION
      ==================================================================== */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 max-w-[90vw] px-4 sm:px-5 py-2.5 rounded-full bg-[#164734] text-[#FFFDF8] border border-[#D4AF65] shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fadeIn text-center"
        >
          <Check className="w-4 h-4 text-[#D4AF65] shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}