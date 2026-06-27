import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            // Define customized materials to match reference image
            const skinMaterial = new THREE.MeshStandardMaterial({
              color: new THREE.Color("#c68670"),
              roughness: 0.6,
              metalness: 0.1,
            });

            const shirtMaterial = new THREE.MeshStandardMaterial({
              color: new THREE.Color("#151515"),
              roughness: 0.8,
              metalness: 0.1,
            });

            const pantMaterial = new THREE.MeshStandardMaterial({
              color: new THREE.Color("#202020"),
              roughness: 0.7,
              metalness: 0.1,
            });

            const shoeMaterial = new THREE.MeshStandardMaterial({
              color: new THREE.Color("#e5e5e5"),
              roughness: 0.5,
              metalness: 0.1,
            });

            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                // Assign materials based on mesh name
                if (
                  child.name === "Plane007" || 
                  child.name === "Ear001" ||
                  child.name === "Hand" ||
                  child.name === "Neck"
                ) {
                  child.material = skinMaterial;
                } else if (child.name === "BODYSHIRT") {
                  child.material = shirtMaterial;
                } else if (child.name === "Pant") {
                  child.material = pantMaterial;
                } else if (child.name === "Shoe" || child.name === "Sole") {
                  child.material = shoeMaterial;
                }
              }
            });

            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
