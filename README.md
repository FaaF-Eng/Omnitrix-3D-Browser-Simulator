# ⌚ Omnitrix — Interactive 3D Simulator

A browser-based interactive 3D simulation of the iconic **Omnitrix** from the Ben 10 universe, developed using HTML, CSS and vanilla JavaScript.

Explore the device in real time, interact with its physical components, activate the selection mechanism and navigate through different alien silhouettes using a fully interactive three-dimensional interface.

Built as a fan-made technical experiment exploring the possibilities of real-time 3D rendering, object manipulation and interactive frontend development.

---

## 📖 About the Project

The **Omnitrix Simulator** is an independent project inspired by the classic Omnitrix design from the original Ben 10 animated series.

The main objective was to transform a static 3D model into a functional and interactive device capable of responding to user input through its own physical components.

The project explores how modern web technologies can be used to simulate mechanical behavior, dynamic lighting, animated geometry and interactive selection systems directly inside a web browser.

Every interaction takes place directly on the 3D model, from pressing the activation buttons to rotating the upper dial and selecting different alien forms.

The entire experience runs without a dedicated game engine.

---

## 🌐 Try the Simulator

🔗 **Experience the Omnitrix online**

👉 [Launch Omnitrix Simulator](https://omnitrix-code.vercel.app/)

> No installation required. Available directly through your browser.

---

## 🖼️ Preview

<p align="center">
  <img src="./omnitrix.png" width="1000" alt="Omnitrix interactive 3D simulator preview" />
</p>

---

## ⚙️ Features

- ⌚ Interactive three-dimensional Omnitrix model
- 🔄 Real-time 360-degree camera rotation
- 🔍 Interactive zoom controls
- 🟢 Dynamic emissive materials and lighting
- 🎛️ Physical button interaction through 3D surface detection
- ⚙️ Retractable mechanical display
- 🔋 Animated internal circuitry
- 🧬 Alien selection system
- 👽 Dynamic alien silhouette rendering
- 🔃 Independent upper dial rotation
- ♾️ Circular alien navigation
- 🎨 Runtime texture manipulation
- ✨ Animated particle network background
- 🖱️ Mouse and touchscreen interaction
- 📱 Responsive browser-based experience
- 🚀 No dedicated game engine required

---

## 🎮 How to Use

| Interaction | Action |
|---|---|
| Drag the model | Rotate the camera |
| Mouse scroll | Zoom in and out |
| Pinch gesture | Adjust zoom on mobile |
| Large side buttons | Activate or deactivate the Omnitrix |
| Small right button | Select the next alien |
| Small left button | Select the previous alien |

Once activated, the upper mechanism rises, revealing its internal circuitry and transforming the classic hourglass symbol into an alien selection display.

Each selection rotates the upper dial independently while keeping the selected alien silhouette correctly oriented.

---

## 🛠️ Technologies Used

**Main stack**

- ⚡ Vanilla JavaScript
- 🎨 CSS3
- 🧱 HTML5
- 🧊 WebGL
- 📦 GLB / glTF 2.0
- 🎥 Google Model Viewer
- 🖌️ HTML Canvas API
- ☁️ Vercel

**3D asset processing**

- 🐍 Python
- 📐 NumPy
- 🖼️ Pillow
- 🔧 Binary GLB manipulation
- 🧮 Mathematical geometry generation

---

## 🧩 Technical Highlights

The project explores several advanced frontend and computer graphics concepts.

### 🧊 Real-Time 3D Rendering

The simulator uses Google's `<model-viewer>` component to render and manipulate GLB assets directly inside the browser.

The rendering system supports interactive camera controls, real-time material updates, animated geometry and dynamic textures.

### ⚙️ Mechanical Animation System

The original static 3D model was modified to support mechanical interactions.

Additional geometry and animation tracks were created to simulate the physical behavior of the device.

- Retractable upper mechanism
- Animated internal piston
- Illuminated circuitry
- Independent dial rotation
- Reversible activation animations
- Synchronized mechanical transitions

### 🧬 Morph Target Animation

The transformation of the original hourglass display into the alien selection interface was implemented using morph targets.

This technique allows the geometry of the display and its internal divisions to transition smoothly between different shapes.

### 🎯 3D Interaction Detection

The simulator identifies individual components through material detection and three-dimensional surface coordinates.

This allows users to interact directly with specific parts of the model, even after rotating the camera.

The interaction system distinguishes between:

- Activation buttons
- Navigation buttons
- Display components
- Camera movement
- Touch gestures
- Non-interactive surfaces

### 🔄 Runtime GLB Manipulation

One of the main technical challenges was implementing independent rotation for specific components of the device.

The JavaScript application processes the GLB binary structure in memory and dynamically modifies the scene hierarchy before rendering.

This process includes:

- Binary buffer processing
- glTF JSON parsing
- Scene graph restructuring
- Mesh grouping
- UV coordinate manipulation
- Quaternion-based rotation
- Animation track generation
- Runtime GLB reconstruction

The resulting model is rendered directly from memory while preserving the original stored asset.

### 👽 Dynamic Alien Selection

The alien selection system automatically discovers numbered PNG files and renders them onto the device's display using a dynamically generated Canvas texture.

Each alien can be added to the collection without manually modifying the application logic.

The system supports:

- Automatic asset discovery
- Dynamic texture replacement
- Transparent PNG silhouettes
- Aspect ratio preservation
- Circular navigation
- Synchronized dial rotation
- Reusable texture allocation

### 🟢 Dynamic Material System

Individual materials are mapped and controlled through JavaScript, allowing the application to modify the device's visual appearance in real time.

The lighting system manages:

- Emissive colors
- Peripheral indicators
- Side button illumination
- Hourglass illumination
- Internal circuitry
- Display materials

---

## 🧠 State Management

The simulator uses a state-based interaction system to coordinate animations and prevent conflicting user inputs.

| State | Description |
|---|---|
| `loading` | Loading and preparing the 3D model |
| `closed` | Device in standby mode |
| `opening` | Activation mechanism in progress |
| `open` | Alien selection available |
| `turning` | Dial rotation and alien switching |
| `closing` | Returning to standby mode |
| `error` | Model initialization failure |

This architecture keeps the mechanical animations synchronized with user interactions.

---

## 🏗️ Project Architecture

The following structure represents the underlying application architecture maintained in the private development repository.

```bash
📦 omnitrix-simulator
 ┣ 📂 assets
 ┃ ┣ 📂 css
 ┃ ┃ ┗ 📄 main.css                  # Layout and visual effects
 ┃ ┣ 📂 img
 ┃ ┃ ┣ 📂 3d
 ┃ ┃ ┃ ┗ 📦 the_omnitrix_ativo.glb  # Animated 3D model
 ┃ ┃ ┣ 📂 aliens
 ┃ ┃ ┃ ┣ 🖼️ alien-01.png
 ┃ ┃ ┃ ┣ 🖼️ alien-02.png
 ┃ ┃ ┃ ┗ 🖼️ ...
 ┃ ┃ ┗ 🖼️ icon.png
 ┃ ┗ 📂 js
 ┃   ┣ 📄 3d.js                     # 3D rendering library
 ┃   ┣ 📄 background.js             # Particle network system
 ┃   ┣ 📄 welcome.js                # Presentation interface
 ┃   ┗ 📄 simulator.js              # Core simulation logic
 ┗ 📄 index.html                    # Application entry point
```

---

## 🚀 Project Goals

This project was developed to explore the capabilities of frontend engineering beyond traditional website interfaces.

The main development goals include:

- Exploring real-time 3D interaction through web technologies
- Simulating physical mechanisms through JavaScript
- Understanding GLB and glTF binary structures
- Manipulating individual 3D components
- Developing reusable animation systems
- Creating dynamic texture rendering systems
- Improving mathematical and spatial programming skills
- Building immersive browser-based experiences

---

## 🔮 Planned Features

- 🔊 Contextual sound effects
- 🟢 Transformation sequences
- 🔴 Recharge and cooldown mechanics
- 🔋 Energy management system
- 🧬 Expanded alien collection
- ✨ Advanced lighting and visual effects
- ⌨️ Additional keyboard controls

---

## 🔒 About the Source Code

> ⚠️ The application source code is currently private.

This public repository was created as a technical showcase and portfolio project.

It provides:

- Project documentation
- Simulator previews
- Technical implementation overview
- Architecture overview
- Live deployment access
- Development insights

The main application and its deployment are maintained in a separate private repository.

---

## 📜 Credits

### Original Franchise

**Ben 10** was created by Man of Action and produced by Cartoon Network Studios.

The Omnitrix, Ben 10 characters and related franchise elements belong to their respective rights holders.

This project is an independent fan-made simulator created for educational, experimental and portfolio purposes.

It is not officially affiliated with, endorsed by or sponsored by Cartoon Network, Warner Bros. Discovery or Man of Action.

### Original 3D Model

- **Model:** THE OMNITRIX
- **Artist:** [Tetra](https://sketchfab.com/Tetraart)
- **Source:** [Sketchfab](https://sketchfab.com/3d-models/the-omnitrix-6eece96485f6433e9a8edf07da72ee90)
- **License:** [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/)

The original model was adapted for this interactive simulator.

Modifications include additional mechanical geometry, animated components, internal circuitry, material adjustments, morph targets and dynamic display functionality.

### Third-Party Libraries

- [Google Model Viewer](https://modelviewer.dev/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

---

## 📄 License

The original application code and documentation developed by **Fabio Teixeira** are proprietary.

All rights reserved for the author's original contributions, except where otherwise stated.

Third-party assets, libraries, trademarks and franchise elements remain subject to their respective licenses and ownership terms.

The original 3D model is credited under its Creative Commons Attribution 4.0 license.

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

Leave a ⭐ on the repository and share the simulator with other Ben 10 fans and developers.

---

<p align="center">
  <strong>It's Hero Time!</strong>
</p>
