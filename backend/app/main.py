
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from urllib.parse import quote
import httpx

from app.api.routes.molecular import router as molecular_router
from app.api.routes.prediction import router as prediction_router
from app.api.routes.visualization import router as visualization_router


app = FastAPI(
    title="MOLECURA",
    description="AI Molecular Discovery and Chemical Intelligence Platform",
    version="1.3.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "application": "MOLECURA",
        "status": "online",
        "version": "1.3.0"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "molecular_engine": "ready",
        "prediction_engine": "ready",
        "visualization_engine": "ready",
        "molecule_search": "ready"
    }


@app.get("/api/v1/molecules/search/{molecule_name}")
async def search_molecule(molecule_name: str):
    if not molecule_name.strip():
        raise HTTPException(
            status_code=400,
            detail="Molecule name cannot be empty."
        )

    url = (
        "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/"
        f"{quote(molecule_name.strip(), safe='')}/property/CanonicalSMILES/JSON"
    )

    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            response = await client.get(url)

        if response.status_code == 404:
            raise HTTPException(
                status_code=404,
                detail="Molecule not found in PubChem."
            )

        response.raise_for_status()
        return response.json()

    except HTTPException:
        raise

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="PubChem request timed out. Try again."
        )

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to PubChem."
        )


app.include_router(molecular_router)
app.include_router(prediction_router)
app.include_router(visualization_router)
