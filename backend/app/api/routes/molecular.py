
from fastapi import APIRouter, HTTPException

from app.schemas.molecular import (
    MolecularAnalysisRequest,
    MolecularComparisonRequest
)

from app.services.molecular_engine import MolecularEngine


router = APIRouter(
    prefix="/api/v1/molecules",
    tags=["Molecular Intelligence"]
)


@router.post("/analyze")
def analyze_molecule(request: MolecularAnalysisRequest):

    try:
        result = MolecularEngine.analyze(request.smiles)

        return {
            "success": True,
            "message": "Molecular analysis completed",
            "data": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )


@router.post("/compare")
def compare_molecules(request: MolecularComparisonRequest):

    try:
        result = MolecularEngine.compare(
            request.smiles1,
            request.smiles2
        )

        return {
            "success": True,
            "message": "Molecular comparison completed",
            "data": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )
