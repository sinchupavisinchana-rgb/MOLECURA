import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense, useMemo } from "react";

const ELEMENT_COLORS = {
  C: "#9099a6",
  O: "#ff4b5c",
  N: "#477bff",
  H: "#e8edf5",
  S: "#f5c542",
  P: "#ff963c",
  F: "#65d98a",
  CL: "#65d98a",
};

const ELEMENT_RADII = {
  C: 0.25,
  O: 0.24,
  N: 0.24,
  H: 0.14,
  S: 0.3,
  P: 0.3,
};

function Atom({ atom }) {
  const element = atom.element?.toUpperCase() || "C";
  const color = ELEMENT_COLORS[element] || "#b58cff";
  const radius = ELEMENT_RADII[element] || 0.23;

  return (
    <mesh position={[atom.x, atom.y, atom.z]}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshStandardMaterial
        color={color}
        metalness={0.25}
        roughness={0.3}
      />
    </mesh>
  );
}

function Bond({ start, end, bondType }) {
  const from = useMemo(
    () => [start.x, start.y, start.z],
    [start]
  );

  const to = useMemo(
    () => [end.x, end.y, end.z],
    [end]
  );

  const direction = useMemo(
    () => [
      to[0] - from[0],
      to[1] - from[1],
      to[2] - from[2],
    ],
    [from, to]
  );

  const length = Math.sqrt(
    direction[0] ** 2 +
    direction[1] ** 2 +
    direction[2] ** 2
  );

  const midpoint = [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2,
    (from[2] + to[2]) / 2,
  ];

  const quaternion = useMemo(() => {
    const vector = new THREE.Vector3(...direction);
    return new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      vector.normalize()
    );
  }, [direction]);

  const radius = bondType === "DOUBLE" ? 0.075 : 0.055;

  return (
    <mesh
      position={midpoint}
      quaternion={quaternion}
    >
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <meshStandardMaterial
        color="#c6d0df"
        metalness={0.5}
        roughness={0.3}
      />
    </mesh>
  );
}

function MoleculeScene({ atoms, bonds }) {
  const atomMap = useMemo(
    () => new Map(atoms.map((atom) => [atom.id, atom])),
    [atoms]
  );

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <pointLight position={[-5, -3, 4]} intensity={1.2} />

      <Stars radius={40} depth={30} count={900} factor={2} fade />

      {bonds.map((bond, index) => {
        const start = atomMap.get(bond.source);
        const end = atomMap.get(bond.target);

        if (!start || !end) return null;

        return (
          <Bond
            key={`bond-${index}`}
            start={start}
            end={end}
            bondType={bond.bond_type}
          />
        );
      })}

      {atoms.map((atom) => (
        <Atom key={atom.id} atom={atom} />
      ))}

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={2}
        maxDistance={15}
      />
    </>
  );
}

export default function MoleculeViewer({ smiles, data }) {
  const molecule = data?.data || data;

  const atoms = molecule?.atoms || [];
  const bonds = molecule?.bonds || [];

  if (!atoms.length) {
    return (
      <div className="viewer-empty">
        <p>Generate a molecular structure to view it in 3D.</p>
      </div>
    );
  }

  return (
    <div className="molecule-viewer">
      <div className="viewer-toolbar">
        <div>
          <strong>3D Molecular Structure</strong>
          <span>{smiles || molecule.canonical_smiles}</span>
        </div>

        <div className="viewer-counts">
          {atoms.length} Atoms · {bonds.length} Bonds
        </div>
      </div>

      <div className="viewer-canvas">
        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={["#080d19"]} />
          <Suspense fallback={null}>
            <MoleculeScene atoms={atoms} bonds={bonds} />
          </Suspense>
        </Canvas>
      </div>

      <div className="viewer-legend">
        <span><i style={{ background: "#9099a6" }} /> Carbon</span>
        <span><i style={{ background: "#ff4b5c" }} /> Oxygen</span>
        <span><i style={{ background: "#477bff" }} /> Nitrogen</span>
        <span><i style={{ background: "#e8edf5" }} /> Hydrogen</span>
      </div>
    </div>
  );
}
