
from pydantic import BaseModel, Field


class MolecularAnalysisRequest(BaseModel):
    smiles: str = Field(
        min_length=1,
        max_length=5000,
        description="Molecular structure in SMILES format"
    )


class MolecularComparisonRequest(BaseModel):
    smiles1: str = Field(min_length=1, max_length=5000)
    smiles2: str = Field(min_length=1, max_length=5000)
