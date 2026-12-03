
from fastapi import APIRouter, HTTPException

from app.schemas.molecular import MolecularAnalysisRequest
from app.services.visualization_engine import (
    MolecularVisualizationEngine
)


router = APIRouter(
    prefix="/api/v1/visualization",
    tags=["3D Molecular Visualization"]
)


@router.post("/3d")
def generate_3d_structure(request: MolecularAnalysisRequest):

    try:
        result = (
            MolecularVisualizationEngine.generate_3d_structure(
                request.smiles
            )
        )

        return {
            "success": True,
            "message": "3D molecular structure generated successfully",
            "data": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="3D molecular structure generation failed"
        )
