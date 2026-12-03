
from fastapi import APIRouter, HTTPException

from app.schemas.molecular import MolecularAnalysisRequest
from app.ml.property_predictor import predictor


router = APIRouter(
    prefix="/api/v1/predictions",
    tags=["AI Property Prediction"]
)


@router.post("/property")
def predict_property(request: MolecularAnalysisRequest):

    try:

        result = predictor.predict(request.smiles)

        return {
            "success": True,
            "message": "Molecular property analysis completed",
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
            detail="Molecular prediction failed"
        )
