
from rdkit import Chem, DataStructs
from rdkit.Chem import Descriptors, Lipinski, rdMolDescriptors
from rdkit.Chem import rdFingerprintGenerator


class MolecularEngine:

    fingerprint_generator = rdFingerprintGenerator.GetMorganGenerator(
        radius=2,
        fpSize=2048
    )

    @staticmethod
    def validate_smiles(smiles: str):
        if not smiles or not smiles.strip():
            raise ValueError("SMILES cannot be empty")

        molecule = Chem.MolFromSmiles(smiles.strip())

        if molecule is None:
            raise ValueError("Invalid molecular SMILES structure")

        return molecule

    @staticmethod
    def analyze(smiles: str):

        molecule = MolecularEngine.validate_smiles(smiles)

        canonical = Chem.MolToSmiles(molecule)

        fingerprint = MolecularEngine.fingerprint_generator.GetFingerprint(
            molecule
        )

        return {
            "input_smiles": smiles,
            "canonical_smiles": canonical,
            "molecular_formula": rdMolDescriptors.CalcMolFormula(molecule),
            "molecular_weight": round(Descriptors.MolWt(molecule), 3),
            "exact_mass": round(Descriptors.ExactMolWt(molecule), 3),
            "logp": round(Descriptors.MolLogP(molecule), 3),
            "tpsa": round(Descriptors.TPSA(molecule), 3),
            "h_bond_donors": Lipinski.NumHDonors(molecule),
            "h_bond_acceptors": Lipinski.NumHAcceptors(molecule),
            "rotatable_bonds": Lipinski.NumRotatableBonds(molecule),
            "heavy_atoms": molecule.GetNumHeavyAtoms(),
            "rings": rdMolDescriptors.CalcNumRings(molecule),
            "fingerprint": fingerprint.ToBitString()
        }

    @staticmethod
    def compare(smiles1: str, smiles2: str):

        mol1 = MolecularEngine.validate_smiles(smiles1)
        mol2 = MolecularEngine.validate_smiles(smiles2)

        fp1 = MolecularEngine.fingerprint_generator.GetFingerprint(mol1)
        fp2 = MolecularEngine.fingerprint_generator.GetFingerprint(mol2)

        similarity = DataStructs.TanimotoSimilarity(fp1, fp2)

        return {
            "smiles_1": Chem.MolToSmiles(mol1),
            "smiles_2": Chem.MolToSmiles(mol2),
            "similarity_score": round(similarity, 4),
            "similarity_percentage": round(similarity * 100, 2)
        }
