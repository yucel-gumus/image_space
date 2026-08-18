# 🌌 Image Space - 3D Multimodal Image Embedding & Vision Studio

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-Multimodal_Vision-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Portfolio](https://img.shields.io/badge/Portfolio-yucelgumus.dev-2563EB?style=for-the-badge&logo=google-chrome&logoColor=white)](https://www.yucelgumus.dev/)

> Yüzlerce görseli ve yapay zeka gömmelerini (embeddings) **Three.js & WebGL** ile 3 boyutlu uzayda (Küre ve UMAP 2D/3D Grid projeksiyonları) görselleştiren, anlamsal görsel araması ve **Google Gemini** ile derinlemesine görüntü analizi sunan 3D görsel uzayı.

---

## 🌟 Öne Çıkan Özellikler

- 🪐 **3D Küre ve UMAP Projeksiyon Düzenleri:** Görselleri benzerlik ilişkilerine göre 3 boyutlu küre (Sphere) veya UMAP boyut indirgeme uzayında konumlandırma (`sphere.json`, `umap-grid.json`).
- 🎮 **Akıcı 3D Kamera & Navigasyon:** Otomatik dönüş (auto-rotation), fare ile serbest uçuş, yumuşak odaklanma (smooth camera zoom) ve serbest açı kontrolleri.
- 🔍 **Anlamsal Görsel Arama & Filtreleme:** Prompt veya anahtar kelimelere göre uzaydaki en yakın görsellere anında odaklanma.
- 🖼️ **Gelişmiş Doku & Bellek Optimizasyonu (Texture Service):** Yüksek çözünürlüklü yüzlerce görsel düğümünü (PhotoNodes) GPU belleğini yormadan dinamik yükleme.
- 🤖 **Google Gemini Görsel Analizi:** Seçilen görsel hakkında anlık çok modlu betimleme, etiketleme ve estetik değerlendirme.

---

## 🏗️ Mimari & 3D WebGL Düzeni

```mermaid
graph TD
    Data[(Görsel Veri Seti & UMAP / Sphere JSON)] --> TextureSvc[Texture & Memory Loader]
    TextureSvc --> Scene[Three.js Scene Content]
    Scene --> Nodes[Photo Nodes & 3D Mesh Matrix]
    Scene --> CamCtrl[Camera Animation & Auto Rotation]
    User([Kullanıcı Etkileşimi]) -->|Seçim & Odaklanma| Nodes
    Nodes --> GeminiService[Gemini Multimodal AI Service]
    GeminiService --> Sidebar[Sidebar Metadata & Caption Deck]
```

| Modül | Açıklama |
| :--- | :--- |
| **`src/components/three/`** | `PhotoViz`, `PhotoNode`, `SceneContent` Three.js bileşenleri |
| **`src/hooks/useCameraAnimation.ts`** | Seçilen görsele 3D bezier eğrisiyle yumuşak kamera geçişi |
| **`src/services/texture/`** | GPU texture yönetimi ve bellek boşaltma mekanizmaları |
| **`src/services/api/llm.service.ts`** | Görselleri Gemini AI ile açıklama ve prompt analizi |

---

## 🚀 Hızlı Başlangıç

### Gereksinimler
- **Node.js**: v18.0+
- **Google Gemini API Key**

### Kurulum

```bash
git clone https://github.com/yucel-gumus/image_space.git
cd image_space

npm install
```

### Ortam Değişkenleri (`.env`)

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

### Çalıştırma

```bash
npm run dev
```

---

## 📂 Proje Dizin Yapısı

```
image_space/
├── public/
│   ├── sphere.json                 # 3D küre koordinat matrisi
│   └── umap-grid.json              # UMAP boyut indirgeme verisi
├── api/
│   ├── analyze-image.ts            # Görsel analiz serverless endpoint
│   └── generate.ts                 # AI görsel üretim endpoint
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── store/                      # Uygulama durum yönetimi
    ├── hooks/
    │   ├── useCameraAnimation.ts   # Kamera animasyonları
    │   ├── useAutoRotation.ts      # Otomatik 3D dönüş
    │   └── useVisibleImages.ts     # Frustum culling / görünürlük optimizasyonu
    ├── components/
    │   ├── three/                  # Three.js 3D bileşenleri
    │   └── ui/                     # Arama, yükleme ve detay panelleri
    └── services/
        ├── texture/                # Doku yükleyici servis
        └── api/llm.service.ts      # Gemini entegrasyonu
```

---

## 📄 Lisans
Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

---

## 👨‍💻 Geliştirici & İletişim

**Yücel Gümüş** - Full Stack Developer

- 🌐 **Web Sitesi / Portfolyo:** [yucelgumus.dev](https://www.yucelgumus.dev/)
- 💼 **LinkedIn:** [linkedin.com/in/yucel-gumus](https://www.linkedin.com/in/yucel-gumus/)
- 🐙 **GitHub:** [@yucel-gumus](https://github.com/yucel-gumus)

<p align="left">
  <a href="https://www.yucelgumus.dev/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Developed%20by-Yücel%20Gümüş-blue?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Yücel Gümüş Portfolio" />
  </a>
</p>
