
from rdkit import Chem
from rdkit.Chem import AllChem


class MolecularVisualizationEngine:

    @staticmethod
    def generate_3d_structure(smiles: str):

        molecule = Chem.MolFromSmiles(smiles)

        if molecule is None:
            raise ValueError("Invalid molecular SMILES structure")

        molecule = Chem.AddHs(molecule)

        result = AllChem.EmbedMolecule(
            molecule,
            randomSeed=42
        )

        if result != 0:
            raise ValueError(
                "Unable to generate 3D molecular coordinates"
            )

        AllChem.MMFFOptimizeMolecule(molecule)

        conformer = molecule.GetConformer()

        atoms = []

        for atom in molecule.GetAtoms():

            position = conformer.GetAtomPosition(atom.GetIdx())

            atoms.append({
                "id": atom.GetIdx(),
                "element": atom.GetSymbol(),
                "x": round(position.x, 4),
                "y": round(position.y, 4),
                "z": round(position.z, 4)
            })

        bonds = []

        for bond in molecule.GetBonds():

            bonds.append({
                "source": bond.GetBeginAtomIdx(),
                "target": bond.GetEndAtomIdx(),
                "bond_type": str(bond.GetBondType())
            })

        return {
            "input_smiles": smiles,
            "canonical_smiles": Chem.MolToSmiles(
                Chem.RemoveHs(molecule)
            ),
            "atom_count": len(atoms),
            "bond_count": len(bonds),
            "atoms": atoms,
            "bonds": bonds,
            "optimization": "MMFF"
        }
