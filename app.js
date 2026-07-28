import * as THREE from "https://cdn.skypack.dev/three@0.129.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js";
import { gsap } from "https://cdn.skypack.dev/gsap";

// camera viewing angle increasing or decreasing the viewing angle to see more or less things
const camera = new THREE.PerspectiveCamera(
  10,
  window.innerWidth / window.innerHeight, // Aspect value ratio of the freame to contain the 3d model
  0.1, // closest distance that camera can see
  1000 // distance that camera can see
);
camera.position.z = 13; // moving the camera position to z-axis to certain distance able to see whole scene

const scene = new THREE.Scene(); // scene will contain all the things related to 3d frame such as model of light.
let bee; // bee model i have downloaded
let mixer;
const loader = new GLTFLoader();
loader.load(
  // to get file information with first parameter being the path of file
  "/demon_bee_full_texture.glb",
  function (gltf) {
    // this will run when model loading process is complete
    bee = gltf.scene; // if successful all the data about bee model and put into the same
    scene.add(bee); // the same contain all the data related to building 3d model we have everything including scene and the camera

    mixer = new THREE.AnimationMixer(bee); // to manage animation in 3js
    mixer.clipAction(gltf.animations[0]).play(); // declare the main animation at position zero to move
    modelMove();
  },
  function (xhr) {}, // this will continuously run during the loading process to help the user check the file loading progress
  function (error) {} // this will run when error occurs during the model loading process
);
const renderer = new THREE.WebGLRenderer({ alpha: true }); // it used to create the canvas API tag in html and used it to draw on the screen. // alpha used to transprent color.
renderer.setSize(window.innerWidth, window.innerHeight); // same size give as the browser
document.getElementById("container3D").appendChild(renderer.domElement); // it convert canvas into 3d container element

// light
const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
scene.add(ambientLight);

const topLight = new THREE.DirectionalLight(0xffffff, 1);
topLight.position.set(500, 500, 500);
scene.add(topLight);

const reRender3D = () => {
  requestAnimationFrame(reRender3D); // used to continuously repeat this function
  renderer.render(scene, camera);
  if (mixer) mixer.update(0.02);
};
// request Animation frame works much better, smother and better performance.
reRender3D();

let arrPositionModel = [
  {
    id: "banner",
    position: { x: 0, y: -1, z: 0 },
    rotation: { x: 0, y: 1.5, z: 0 },
  },
  {
    id: "intro",
    position: { x: 1, y: -1, z: -5 },
    rotation: { x: 0.5, y: -0.5, z: 0 },
  },
  {
    id: "description",
    position: { x: -1, y: -1, z: -5 },
    rotation: { x: 0, y: 0.5, z: 0 },
  },
  {
    id: "contact",
    position: { x: 0.8, y: -1, z: 0 },
    rotation: { x: 0.3, y: -0.5, z: 0 },
  },
];
const modelMove = () => {
  const sections = document.querySelectorAll(".section");
  let currentSection;
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 3) {
      currentSection = section.id;
    }
  });
  let position_active = arrPositionModel.findIndex(
    (val) => val.id == currentSection
  );
  if (position_active >= 0) {
    let new_coordinates = arrPositionModel[position_active];
    gsap.to(bee.position, {
      x: new_coordinates.position.x,
      y: new_coordinates.position.y,
      z: new_coordinates.position.z,
      duration: 3,
      ease: "power1.out",
    });
    gsap.to(bee.rotation, {
      x: new_coordinates.rotation.x,
      y: new_coordinates.rotation.y,
      z: new_coordinates.rotation.z,
      duration: 3,
      ease: "power1.out",
    });
  }
};
window.addEventListener("scroll", () => {
  if (bee) {
    modelMove();
  }
});
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
