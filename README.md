# ⌚ Omnitrix — Interactive 3D Simulator

A fan-made interactive 3D simulator inspired by the classic **Omnitrix** from Ben 10, built with HTML, CSS and vanilla JavaScript.

Activate the device, rotate the dial and explore different alien silhouettes directly in your browser.

---

## 🌐 Try the Simulator

👉 [Launch Omnitrix Simulator](https://omnitrix-code.vercel.app/)

> Available on desktop and mobile. No installation required.

---

## 🖼️ Preview

<p align="center">
  <img src="./simulator.png" width="1000" alt="Omnitrix interactive 3D simulator preview" />
</p>

---

## 📖 About the Project

I developed this simulator to explore the possibilities of real-time 3D rendering and interaction through web technologies.

The main challenge was transforming a static 3D model into a functional device with mechanical animations, dynamic materials and interactive components, all running directly in the browser without a dedicated game engine.

---

## ⚙️ Features

- ⌚ Interactive 3D Omnitrix model
- 🔄 360-degree rotation and zoom
- 🟢 Dynamic lighting and emissive materials
- 🎛️ Interactive physical buttons
- ⚙️ Retractable display with illuminated circuitry
- 👽 Dynamic alien selection system
- 🔃 Independent dial rotation
- ✨ Animated particle background
- 📱 Mouse and touchscreen support

---

## 🎮 How to Use

| Interaction | Action |
|---|---|
| Drag | Rotate the camera |
| Scroll or pinch | Zoom in and out |
| Large side buttons | Activate or deactivate the Omnitrix |
| Small right button | Next alien |
| Small left button | Previous alien |

---

## 🛠️ Technologies

- **Frontend** — HTML5, CSS3, Vanilla JavaScript
- **3D Rendering** — WebGL, Google Model Viewer, GLB / glTF 2.0
- **Graphics** — HTML Canvas API
- **3D Processing** — Python, NumPy, Pillow
- **Deployment** — Vercel

---

## 🧩 Technical Highlights

### Mechanical Animation

The original 3D model was modified to include a retractable mechanism, internal circuitry and morph targets that transform the classic hourglass into an alien selection display.

### Runtime GLB Manipulation

The application processes the GLB binary structure in memory, reorganizing meshes and generating animation tracks to enable independent dial rotation using quaternions.

### 3D Interaction

Material detection and UV coordinates identify individual buttons directly on the model, regardless of the camera angle.

### Dynamic Textures

Alien silhouettes are automatically loaded from PNG files and rendered onto the display through a reusable Canvas texture, allowing new aliens to be added without modifying the application logic.

---

## 🔮 Planned Features

- 🔊 Original sound design
- 🟢 Transformation sequences
- 🔴 Recharge and cooldown mechanics
- 🔋 Energy management
- 🧬 Expanded alien collection

---

## 🔒 Source Code

The application source code is currently private.

This repository serves as a public portfolio showcase containing project documentation, technical details, previews and access to the live simulator.

---

## 📜 Credits & License

**Ben 10** was created by Man of Action and produced by Cartoon Network Studios.

This is an independent fan-made project developed for educational and portfolio purposes, with no official affiliation to the original franchise.

All rights reserved for the original code and contributions developed by **Fabio Teixeira**.

Third-party assets remain subject to their respective licenses.
---

## 👨‍💻 Author

**Fabio Teixeira**  
Frontend Developer

<p align="left">
  <a href="https://www.linkedin.com/in/eng-fabio-teixeira/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://github.com/FaaF-Eng">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="mailto:fabio.teixeira.eng@outlook.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/>
  </a>
</p>

---

## ⭐ If You Liked the Project

Leave a ⭐ on the repository.

<p align="center">
  <strong>It's Hero Time!</strong>
</p>
