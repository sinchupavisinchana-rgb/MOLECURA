
import numpy as np

from rdkit import Chem
from rdkit.Chem import Descriptors, rdFingerprintGenerator

from sklearn.ensemble import RandomForestRegressor


class MolecularPropertyPredictor:

    def __init__(self):

        self.generator = rdFingerprintGenerator.GetMorganGenerator(
            radius=2,
            fpSize=2048
        )

        self.model = RandomForestRegressor(
            n_estimators=100,
            random_state=42,
            max_depth=12,
            n_jobs=-1
        )

        self.is_trained = False

    def generate_features(self, smiles):

        molecule = Chem.MolFromSmiles(smiles)

        if molecule is None:
            raise ValueError("Invalid molecular SMILES")

        fingerprint = self.generator.GetFingerprint(molecule)

        fp_array = np.array(
            list(fingerprint.ToBitString()),
            dtype=float
        )

        descriptors = np.array([
            Descriptors.MolWt(molecule),
            Descriptors.MolLogP(molecule),
            Descriptors.TPSA(molecule),
            Descriptors.NumHDonors(molecule),
            Descriptors.NumHAcceptors(molecule),
            Descriptors.NumRotatableBonds(molecule),
            Descriptors.RingCount(molecule)
        ], dtype=float)

        return np.concatenate([fp_array, descriptors])

    def train_demo_model(self):

        training_smiles = [
            "CCO", "CCCO", "CCCCO",
            "CC", "CCC", "CCCC",
            "CC(=O)O", "CCN", "CCCN",
            "c1ccccc1", "Cc1ccccc1",
            "CC(=O)C", "CCOC", "CCS",
            "CCCl", "CCBr", "CO", "CCOCC",
            "C1CCCCC1", "c1ccncc1",
            "CC(C)O", "CC(C)C",
            "CC(=O)N", "CC(=O)OC"
        ]

        X = []
        y = []

        for smiles in training_smiles:

            molecule = Chem.MolFromSmiles(smiles)

            if molecule is None:
                continue

            features = self.generate_features(smiles)

            # Demonstration target derived from molecular descriptors.
            # This is not experimental solubility data.
            target = (
                -0.5 * Descriptors.MolLogP(molecule)
                + 0.002 * Descriptors.TPSA(molecule)
                - 0.001 * Descriptors.MolWt(molecule)
            )

            X.append(features)
            y.append(target)

        self.model.fit(np.array(X), np.array(y))
        self.is_trained = True

        return len(X)

    def predict(self, smiles):

        if not self.is_trained:
            self.train_demo_model()

        features = self.generate_features(smiles)

        prediction = self.model.predict(
            features.reshape(1, -1)
        )[0]

        molecule = Chem.MolFromSmiles(smiles)

        return {
            "input_smiles": smiles,
            "predicted_score": round(float(prediction), 4),
            "molecular_weight": round(
                Descriptors.MolWt(molecule), 3
            ),
            "logp": round(
                Descriptors.MolLogP(molecule), 3
            ),
            "tpsa": round(
                Descriptors.TPSA(molecule), 3
            ),
            "model_type": "Random Forest",
            "training_mode": "Synthetic demonstration data",
            "scientific_note": (
                "Demonstration score only. "
                "Not an experimentally validated "
                "solubility or drug property prediction."
            )
        }


predictor = MolecularPropertyPredictor()
