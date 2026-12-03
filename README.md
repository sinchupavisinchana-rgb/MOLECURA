\# 🧬 MOLECURA

\### AI-Powered Molecular Discovery \& Analysis Platform



\*\*MOLECURA\*\* is an intelligent molecular discovery platform designed to explore chemical structures, analyze molecular properties, compare molecular similarity, and visualize molecules in interactive 3D.



It combines cheminformatics, machine learning, and modern web technologies to provide an interactive workspace for molecular exploration.



\---



\## ✨ Key Features



\### 1. Molecular Analysis

\- Analyze chemical structures using SMILES notation.

\- Calculate molecular descriptors using RDKit.

\- Explore molecular structure information.

\- Search molecules by chemical name using PubChem integration.



\### 2. AI Property Prediction

\- Machine-learning-based molecular property scoring.

\- Random Forest demonstration model.

\- Interactive prediction results.

\- Molecular property exploration.



\### 3. 3D Molecular Visualization

\- Generate 3D molecular coordinates.

\- Display atoms and chemical bonds.

\- Interactive molecular rotation and zoom.

\- MMFF geometry optimization through RDKit.



\### 4. Molecular Comparison

\- Compare two molecular structures.

\- Calculate molecular fingerprint similarity.

\- Display similarity scores and percentages.

\- Interactive comparison results.



\### 5. Modern Dashboard

\- Premium dark scientific interface.

\- Responsive dashboard layout.

\- Molecular analysis workspace.

\- Backend API connection status.



\---



\## 🛠️ Technology Stack



| Category | Technologies |

|---|---|

| Frontend | React, JavaScript, Vite |

| UI Icons | Lucide React |

| 3D Visualization | Three.js, React Three Fiber, Drei |

| Backend | Python, FastAPI |

| Chemistry Toolkit | RDKit |

| Machine Learning | Scikit-learn, Random Forest |

| Numerical Computing | NumPy, Pandas |

| External Data | PubChem PUG REST API |

| API Documentation | FastAPI Swagger UI |



\---



\## 🏗️ Project Architecture



```text

MOLECURA/

│

├── backend/

│   ├── app/

│   │   ├── api/

│   │   │   └── routes/

│   │   │       ├── molecular.py

│   │   │       ├── prediction.py

│   │   │       └── visualization.py

│   │   │

│   │   ├── ml/

│   │   │   └── property\_predictor.py

│   │   │

│   │   ├── schemas/

│   │   │   └── molecular.py

│   │   │

│   │   ├── services/

│   │   │   ├── molecular\_engine.py

│   │   │   └── visualization\_engine.py

│   │   │

│   │   └── main.py

│   │

│   └── requirements.txt

│

├── frontend/

│   ├── src/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   └── MoleculeViewer.jsx

│   │

│   ├── package.json

│   └── index.html

│

├── docs/

│

└── README.md

```



\---



\## ⚙️ Installation and Setup



\### Prerequisites



Install the following:



\- Python 3.11 or compatible version supported by your RDKit installation

\- Node.js and npm

\- Git



\### 1. Clone the Repository



```bash

git clone https://github.com/sinchupavisinchana-rgb/MOLECURA.git

cd MOLECURA

```



\### 2. Backend Setup



```powershell

cd backend



python -m venv .venv



.\\.venv\\Scripts\\Activate.ps1



pip install -r requirements.txt

```



\### 3. Start the Backend



```powershell

python -m uvicorn app.main:app --reload

```



Backend URL:



`http://127.0.0.1:8000`



API documentation:



`http://127.0.0.1:8000/docs`



\### 4. Frontend Setup



Open a separate terminal:



```powershell

cd MOLECURA/frontend



npm install



npm run dev

```



Frontend URL:



`http://localhost:5173`



\---



\## 🔌 API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/health` | Check backend health |

| POST | `/api/v1/molecules/analyze` | Analyze a molecule |

| POST | `/api/v1/molecules/compare` | Compare two molecules |

| POST | `/api/v1/predictions/property` | Generate demonstration property scores |

| POST | `/api/v1/visualization/3d` | Generate 3D molecular coordinates |

| GET | `/api/v1/molecules/search/{molecule\_name}` | Search molecule information |



\---



\## 🧪 Example Molecular Structures



Try these SMILES representations:



| Molecule | SMILES |

|---|---|

| Ethanol | `CCO` |

| Propanol | `CCCO` |

| Aspirin | `CC(=O)OC1=CC=CC=C1C(=O)O` |

| Caffeine | `CN1C=NC2=C1C(=O)N(C(=O)N2C)C` |

| Benzene | `C1=CC=CC=C1` |



\---



\## 🧠 Machine Learning Disclaimer



The current property-scoring model uses synthetic demonstration data and a Random Forest algorithm.



Its scores are intended for software demonstration and experimentation. They are \*\*not experimentally validated molecular property predictions\*\*, clinical results, or drug-discovery recommendations.



\---



\## 🔬 Scientific Technologies



\- \*\*RDKit:\*\* Molecular representation, chemical descriptors, and 3D structure generation.

\- \*\*Scikit-learn:\*\* Demonstration machine-learning model.

\- \*\*Three.js:\*\* Interactive 3D rendering.

\- \*\*PubChem:\*\* External chemical information retrieval.



\---



\## 🚀 Future Enhancements



\- Integration of experimentally validated molecular datasets.

\- Advanced molecular property prediction.

\- Molecular docking integration.

\- Advanced molecular similarity search.

\- Molecular structure optimization.

\- Expanded chemical database integration.

\- Research-oriented molecular discovery workflows.



\---



\## 🎯 Project Objective



The objective of MOLECURA is to create an accessible molecular exploration environment that brings together cheminformatics, machine learning, and interactive 3D visualization in one platform.



\---



\## 👨‍💻 Developer



\*\*MOLECURA — AI Molecular Discovery Platform\*\*



Developed as a software-based molecular discovery and analysis project.



\---



\## 📄 License



This project is available under the MIT License. Add a `LICENSE` file to the repository if you intend to distribute it under that license.

