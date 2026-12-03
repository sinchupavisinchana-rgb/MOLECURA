
import { useEffect, useState } from "react";
import {
  Activity,
  Atom,
  BarChart3,
  Brain,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  FlaskConical,
  Gauge,
  GitCompareArrows,
  Home,
  Loader2,
  Menu,
  Microscope,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

import MoleculeViewer from "./MoleculeViewer";
import "./App.css";

const API = "http://127.0.0.1:8000";

const navigation = [
  { name: "Overview", icon: Home },
  { name: "Molecular Analysis", icon: FlaskConical },
  { name: "AI Prediction", icon: Brain },
  { name: "3D Visualization", icon: Atom },
  { name: "Comparison", icon: GitCompareArrows },
  { name: "Settings", icon: Settings },
];

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const result = await response.json();

  if (!response.ok) {
    const detail = result.detail;
    throw new Error(
      Array.isArray(detail)
        ? detail.map((item) => item.msg).join(", ")
        : detail || "Request failed"
    );
  }

  if (result.success === false) {
    throw new Error(result.message || "Request failed");
  }

  return result.data ?? result;
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Panel({ title, subtitle, children, className = "" }) {
  return (
    <div className={`panel ${className}`}>
      <div className="panel-heading">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function MoleculeInput({
  value,
  onChange,
  label = "Molecular SMILES",
  placeholder = "Enter SMILES, e.g. CCO",
}) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  loading,
  disabled,
  secondary = false,
}) {
  return (
    <button
      className={secondary ? "secondary-button" : "primary-button"}
      onClick={onClick}
      disabled={loading || disabled}
    >
      {loading ? <Loader2 className="spin" size={17} /> : <Zap size={17} />}
      {loading ? "Processing..." : children}
    </button>
  );
}

function ResultObject({ data }) {
  if (!data) return null;

  return (
    <div className="result-grid">
      {Object.entries(data).map(([key, value]) => {
        if (
          value === null ||
          value === undefined ||
          typeof value === "object"
        ) {
          return null;
        }

        return (
          <div className="result-item" key={key}>
            <span>{key.replaceAll("_", " ")}</span>
            <strong>{String(value)}</strong>
          </div>
        );
      })}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, description }) {
  return (
    <div className="metric-card">
      <div className="metric-icon">
        <Icon size={21} />
      </div>
      <span>{label}</span>
      <h3>{value}</h3>
      <p>{description}</p>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [smiles, setSmiles] = useState("CCO");
  const [smiles2, setSmiles2] = useState("CCCO");
  const [moleculeName, setMoleculeName] = useState("Caffeine");

  const [analysis, setAnalysis] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [visualization, setVisualization] = useState(null);
  const [comparison, setComparison] = useState(null);

  const [loading, setLoading] = useState(false);
  const [loadingType, setLoadingType] = useState("");
  const [error, setError] = useState("");
  const [apiStatus, setApiStatus] = useState("Checking");

  useEffect(() => {
    checkAPI();
  }, []);

  async function checkAPI() {
    try {
      await apiRequest("/health");
      setApiStatus("Online");
    } catch {
      setApiStatus("Offline");
    }
  }

  function startLoading(type) {
    setError("");
    setLoading(true);
    setLoadingType(type);
  }

  function stopLoading() {
    setLoading(false);
    setLoadingType("");
  }

  async function analyzeMolecule() {
    if (!smiles.trim()) {
      setError("Enter a molecular SMILES structure.");
      return;
    }

    startLoading("analysis");

    try {
      const data = await apiRequest("/api/v1/molecules/analyze", {
        method: "POST",
        body: JSON.stringify({ smiles: smiles.trim() }),
      });

      setAnalysis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      stopLoading();
    }
  }

  async function predictProperties() {
    if (!smiles.trim()) {
      setError("Enter a molecular SMILES structure.");
      return;
    }

    startLoading("prediction");

    try {
      const data = await apiRequest("/api/v1/predictions/property", {
        method: "POST",
        body: JSON.stringify({ smiles: smiles.trim() }),
      });

      setPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      stopLoading();
    }
  }

  async function generate3D() {
    if (!smiles.trim()) {
      setError("Enter a molecular SMILES structure.");
      return;
    }

    startLoading("visualization");

    try {
      const data = await apiRequest("/api/v1/visualization/3d", {
        method: "POST",
        body: JSON.stringify({ smiles: smiles.trim() }),
      });

      setVisualization(data);
    } catch (err) {
      setError(err.message);
    } finally {
      stopLoading();
    }
  }

  // Correct backend request: smiles1 and smiles2
  async function compareMolecules() {
    if (!smiles.trim() || !smiles2.trim()) {
      setError("Enter both molecular SMILES structures.");
      return;
    }

    startLoading("comparison");

    try {
      const data = await apiRequest("/api/v1/molecules/compare", {
        method: "POST",
        body: JSON.stringify({
          smiles1: smiles.trim(),
          smiles2: smiles2.trim(),
        }),
      });

      setComparison(data);
    } catch (err) {
      setError(err.message);
    } finally {
      stopLoading();
    }
  }

  async function findMolecule() {
    if (!moleculeName.trim()) {
      setError("Enter a molecule name.");
      return;
    }

    startLoading("search");

    try {
      const data = await apiRequest(
        `/api/v1/molecules/search/${encodeURIComponent(
          moleculeName.trim()
        )}`
      );

      const properties =
        data?.PropertyTable?.Properties?.[0] ||
        data?.properties?.[0] ||
        data;

      const foundSmiles =
        properties?.ConnectivitySMILES ||
        properties?.CanonicalSMILES ||
        properties?.SMILES;

      if (!foundSmiles) {
        throw new Error("No SMILES structure was returned for this molecule.");
      }

      setSmiles(foundSmiles);
      setAnalysis(null);
      setPrediction(null);
      setVisualization(null);
      setActiveTab("Molecular Analysis");
    } catch (err) {
      setError(err.message);
    } finally {
      stopLoading();
    }
  }

  function renderOverview() {
    return (
      <>
        <SectionHeading
          eyebrow="INTELLIGENT MOLECULAR DISCOVERY"
          title="Molecular Discovery Workspace"
          description="Explore molecular structures, analyze chemical properties and investigate molecular similarity."
        />

        <div className="metrics-grid">
          <MetricCard
            icon={Activity}
            label="Platform Status"
            value={apiStatus}
            description="Backend connectivity"
          />
          <MetricCard
            icon={Atom}
            label="Current Molecule"
            value={smiles ? "Loaded" : "Not loaded"}
            description={smiles}
          />
          <MetricCard
            icon={Brain}
            label="AI Engine"
            value="Ready"
            description="Demonstration property model"
          />
          <MetricCard
            icon={ShieldCheck}
            label="Analysis Engine"
            value="RDKit"
            description="Chemical structure toolkit"
          />
        </div>

        <Panel
          title="Quick Molecular Analysis"
          subtitle="Enter a SMILES representation to begin."
        >
          <div className="input-row">
            <MoleculeInput value={smiles} onChange={setSmiles} />
            <ActionButton
              onClick={analyzeMolecule}
              loading={loading && loadingType === "analysis"}
            >
              Analyze Molecule
            </ActionButton>
          </div>
          {analysis && <ResultObject data={analysis} />}
        </Panel>

        <div className="feature-grid">
          {[
            {
              icon: FlaskConical,
              title: "Molecular Analysis",
              description: "Inspect chemical structures and molecular descriptors.",
              tab: "Molecular Analysis",
            },
            {
              icon: Brain,
              title: "AI Property Scoring",
              description: "Explore demonstration property scores.",
              tab: "AI Prediction",
            },
            {
              icon: Atom,
              title: "3D Visualization",
              description: "View and rotate molecular structures in 3D.",
              tab: "3D Visualization",
            },
            {
              icon: GitCompareArrows,
              title: "Molecular Comparison",
              description: "Calculate molecular fingerprint similarity.",
              tab: "Comparison",
            },
          ].map((feature) => (
            <button
              className="feature-card"
              key={feature.title}
              onClick={() => setActiveTab(feature.tab)}
            >
              <feature.icon size={24} />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <ChevronRight size={17} />
            </button>
          ))}
        </div>
      </>
    );
  }

  function renderAnalysis() {
    return (
      <>
        <SectionHeading
          eyebrow="CHEMICAL INTELLIGENCE"
          title="Molecular Analysis"
          description="Analyze molecular structures and calculate chemical descriptors."
        />

        <Panel title="Structure Input" subtitle="Provide a valid SMILES string.">
          <MoleculeInput value={smiles} onChange={setSmiles} />
          <ActionButton
            onClick={analyzeMolecule}
            loading={loading && loadingType === "analysis"}
          >
            Analyze Structure
          </ActionButton>
        </Panel>

        {analysis && (
          <Panel title="Analysis Results" subtitle="Molecular analysis response">
            <ResultObject data={analysis} />
          </Panel>
        )}

        <Panel title="Find Molecule by Name" subtitle="Search PubChem through the backend.">
          <div className="input-row">
            <div className="input-group">
              <label>Molecule name</label>
              <input
                value={moleculeName}
                onChange={(event) => setMoleculeName(event.target.value)}
                placeholder="e.g. Aspirin, Caffeine, Paracetamol"
              />
            </div>
            <ActionButton
              onClick={findMolecule}
              loading={loading && loadingType === "search"}
            >
              <Search size={16} /> Find Molecule
            </ActionButton>
          </div>
        </Panel>
      </>
    );
  }

  function renderPrediction() {
    return (
      <>
        <SectionHeading
          eyebrow="MACHINE LEARNING"
          title="AI Property Prediction"
          description="Explore molecular property scoring using the demonstration machine-learning model."
        />

        <Panel title="Prediction Input" subtitle="Enter the molecular structure.">
          <MoleculeInput value={smiles} onChange={setSmiles} />
          <ActionButton
            onClick={predictProperties}
            loading={loading && loadingType === "prediction"}
          >
            Generate AI Score
          </ActionButton>
        </Panel>

        {prediction && (
          <Panel title="AI Prediction Results">
            <ResultObject data={prediction} />
          </Panel>
        )}

        <p className="disclaimer">
          <CircleHelp size={16} />
          Model scores are based on synthetic demonstration data. They are
          not experimentally validated drug-property predictions.
        </p>
      </>
    );
  }

  function renderVisualization() {
    return (
      <>
        <SectionHeading
          eyebrow="INTERACTIVE CHEMISTRY"
          title="3D Molecular Visualization"
          description="Generate an optimized 3D molecular structure and explore it interactively."
        />

        <Panel title="Molecule Configuration">
          <MoleculeInput value={smiles} onChange={setSmiles} />
          <ActionButton
            onClick={generate3D}
            loading={loading && loadingType === "visualization"}
          >
            Generate 3D Structure
          </ActionButton>
        </Panel>

        <Panel
          title="Interactive 3D Viewer"
          subtitle="Drag to rotate, scroll to zoom."
          className="viewer-panel"
        >
          {visualization ? (
            <MoleculeViewer smiles={smiles} data={visualization} />
          ) : (
            <div className="viewer-empty">
              <Atom size={54} />
              <h3>No 3D structure generated</h3>
              <p>Enter a SMILES structure and select Generate 3D Structure.</p>
            </div>
          )}
        </Panel>
      </>
    );
  }

  function renderComparison() {
    const score =
      comparison?.similarity_percentage ??
      (comparison?.similarity_score != null
        ? comparison.similarity_score * 100
        : null);

    return (
      <>
        <SectionHeading
          eyebrow="MOLECULAR INTELLIGENCE"
          title="Molecular Comparison"
          description="Compare two chemical structures using molecular similarity."
        />

        <Panel
          title="Compare Two Molecules"
          subtitle="Enter the SMILES representation of each molecule."
        >
          <div className="comparison-inputs">
            <MoleculeInput
              label="Molecule 1 — SMILES"
              value={smiles}
              onChange={setSmiles}
              placeholder="First molecule, e.g. CCO"
            />

            <MoleculeInput
              label="Molecule 2 — SMILES"
              value={smiles2}
              onChange={setSmiles2}
              placeholder="Second molecule, e.g. CCCO"
            />
          </div>

          <ActionButton
            onClick={compareMolecules}
            loading={loading && loadingType === "comparison"}
            disabled={!smiles.trim() || !smiles2.trim()}
          >
            Compare Molecules
          </ActionButton>
        </Panel>

        {comparison && (
          <Panel
            title="Similarity Results"
            subtitle="Molecular fingerprint comparison"
          >
            <div className="similarity-result">
              <span>Similarity Percentage</span>
              <h2>
                {score !== null ? `${Number(score).toFixed(2)}%` : "N/A"}
              </h2>

              {score !== null && (
                <div className="similarity-track">
                  <div
                    className="similarity-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, Number(score)))}%`,
                    }}
                  />
                </div>
              )}
            </div>

            <div className="comparison-details">
              <div className="result-item">
                <span>First Molecule</span>
                <strong>{comparison.smiles_1 || smiles}</strong>
              </div>
              <div className="result-item">
                <span>Second Molecule</span>
                <strong>{comparison.smiles_2 || smiles2}</strong>
              </div>
              <div className="result-item">
                <span>Similarity Score</span>
                <strong>{comparison.similarity_score ?? "N/A"}</strong>
              </div>
            </div>
          </Panel>
        )}
      </>
    );
  }

  function renderSettings() {
    return (
      <>
        <SectionHeading
          eyebrow="PLATFORM CONFIGURATION"
          title="Settings"
          description="MOLECURA platform information and connection status."
        />

        <Panel title="Backend Connection">
          <div className="settings-row">
            <span>API Server</span>
            <strong>{API}</strong>
          </div>
          <div className="settings-row">
            <span>Connection Status</span>
            <strong>{apiStatus}</strong>
          </div>
          <ActionButton onClick={checkAPI}>
            Check API Connection
          </ActionButton>
        </Panel>

        <Panel title="Platform Information">
          <ResultObject
            data={{
              platform: "MOLECURA",
              version: "1.0.0",
              molecular_engine: "RDKit",
              prediction_engine: "Random Forest demonstration model",
              visualization: "React Three Fiber",
            }}
          />
        </Panel>
      </>
    );
  }

  function renderPage() {
    switch (activeTab) {
      case "Molecular Analysis":
        return renderAnalysis();
      case "AI Prediction":
        return renderPrediction();
      case "3D Visualization":
        return renderVisualization();
      case "Comparison":
        return renderComparison();
      case "Settings":
        return renderSettings();
      default:
        return renderOverview();
    }
  }

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Atom size={27} />
          </div>
          <div>
            <h2>MOLECURA</h2>
            <span>MOLECULAR DISCOVERY</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={
                  activeTab === item.name ? "nav-item active" : "nav-item"
                }
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false);
                  setError("");
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {activeTab === item.name && <ChevronRight size={16} />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-status">
            <span className={apiStatus === "Online" ? "status-dot" : "status-dot offline"} />
            <span>API {apiStatus}</span>
          </div>
          <p>MOLECURA © 2026</p>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{activeTab}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="connection-badge">
              <span className={apiStatus === "Online" ? "status-dot" : "status-dot offline"} />
              {apiStatus}
            </div>
            <div className="profile-icon">
              <Microscope size={20} />
            </div>
          </div>
        </header>

        <div className="page-content">
          {error && (
            <div className="error-message">
              <CircleHelp size={18} />
              <span>{error}</span>
              <button onClick={() => setError("")}>
                <X size={17} />
              </button>
            </div>
          )}

          {renderPage()}

          <footer className="app-footer">
            <span>MOLECURA — AI Molecular Discovery Platform</span>
            <span>Built for molecular exploration</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
