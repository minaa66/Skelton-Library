import React, { useEffect, useState } from "react";
import {
  SkeletonProvider,
  useSkeleton,
  withSkeleton,
} from "@auto-skeleton/react";
import { Rule } from "../../../src/types";
import {
  DevToolsOverlay,
  useDevTools,
} from "../../../src/devtools/DevToolsOverlay";

// Product Card with custom data attributes for rules engine
const ProductCardBase: React.FC = () => (
  <div
    className="product-card"
    data-skeleton="card"
    style={{
      display: "grid",
      gridTemplateColumns: "120px 1fr",
      gap: 16,
      alignItems: "center",
      padding: 16,
      border: "1px solid #e5e7eb",
      borderRadius: 12,
    }}
  >
    <img
      src="/placeholder.jpg"
      width={120}
      height={80}
      style={{ objectFit: "cover", borderRadius: 8 }}
    />
    <div>
      <h3 style={{ margin: "4px 0" }}>Modern Lamp</h3>
      <p style={{ margin: "4px 0" }}>
        Soft ambient lighting for your workspace.
      </p>
      <button style={{ marginTop: 8, padding: "8px 12px", borderRadius: 8 }}>
        Add to cart
      </button>
    </div>
  </div>
);

// Profile component with avatar template
const ProfileCard: React.FC = () => (
  <div
    className="profile"
    data-skeleton="profile"
    style={{
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: 16,
      border: "1px solid #e5e7eb",
      borderRadius: 12,
      marginBottom: 16,
    }}
  >
    <div
      className="avatar"
      style={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        backgroundColor: "#3b82f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontWeight: "bold",
      }}
    >
      JD
    </div>
    <div style={{ flex: 1 }}>
      <h4 style={{ margin: "0 0 4px 0" }}>John Doe</h4>
      <p style={{ margin: 0, color: "#6b7280" }}>Senior Developer</p>
    </div>
  </div>
);

// Flex layout example
const FlexLayoutExample: React.FC = () => (
  <div
    style={{
      display: "flex",
      gap: 16,
      marginBottom: 24,
      flexWrap: "wrap",
    }}
  >
    <div
      style={{
        flex: 1,
        minWidth: 200,
        padding: 16,
        border: "1px solid #e5e7eb",
        borderRadius: 8,
      }}
    >
      <h4>Feature 1</h4>
      <p>Advanced skeleton detection with custom rules engine.</p>
    </div>
    <div
      style={{
        flex: 1,
        minWidth: 200,
        padding: 16,
        border: "1px solid #e5e7eb",
        borderRadius: 8,
      }}
    >
      <h4>Feature 2</h4>
      <p>Layout preservation for grid and flex containers.</p>
    </div>
    <div
      style={{
        flex: 1,
        minWidth: 200,
        padding: 16,
        border: "1px solid #e5e7eb",
        borderRadius: 8,
      }}
    >
      <h4>Feature 3</h4>
      <p>UI library adapters for MUI, Chakra, and Ant Design.</p>
    </div>
  </div>
);

// Table example
const TableExample: React.FC = () => (
  <table
    style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24 }}
  >
    <thead>
      <tr style={{ backgroundColor: "#f9fafb" }}>
        <th
          style={{
            padding: 12,
            textAlign: "left",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          Name
        </th>
        <th
          style={{
            padding: 12,
            textAlign: "left",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          Role
        </th>
        <th
          style={{
            padding: 12,
            textAlign: "left",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          Status
        </th>
        <th
          style={{
            padding: 12,
            textAlign: "left",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          Actions
        </th>
      </tr>
    </thead>
    <tbody>
      {[1, 2, 3].map((i) => (
        <tr key={i}>
          <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>
            User {i}
          </td>
          <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>
            Developer
          </td>
          <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>
            Active
          </td>
          <td style={{ padding: 12, borderBottom: "1px solid #e5e7eb" }}>
            <button
              style={{ padding: "4px 8px", marginRight: 8, borderRadius: 4 }}
            >
              Edit
            </button>
            <button style={{ padding: "4px 8px", borderRadius: 4 }}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

// Tailwind CSS example components
const TailwindExample: React.FC = () => (
  <div style={{ marginBottom: 24 }}>
    {/* Tailwind Card */}
    <div
      className="card"
      style={{
        padding: 24,
        borderRadius: 8,
        backgroundColor: "#fff",
        boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb",
        marginBottom: 16,
      }}
    >
      <h3
        className="text-xl"
        style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}
      >
        Tailwind Card
      </h3>
      <p
        className="text-base"
        style={{ fontSize: 16, color: "#6b7280", marginBottom: 16 }}
      >
        This card uses Tailwind CSS classes for styling and skeleton detection.
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        <button
          className="btn btn-primary"
          style={{
            padding: "8px 16px",
            backgroundColor: "#3b82f6",
            color: "white",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
          }}
        >
          Primary Button
        </button>
        <button
          className="btn btn-secondary"
          style={{
            padding: "8px 16px",
            backgroundColor: "#6b7280",
            color: "white",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
          }}
        >
          Secondary
        </button>
      </div>
    </div>

    {/* Tailwind Typography */}
    <div style={{ marginBottom: 16 }}>
      <h1
        className="text-4xl"
        style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}
      >
        Large Heading
      </h1>
      <h2
        className="text-2xl"
        style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}
      >
        Medium Heading
      </h2>
      <p className="text-lg" style={{ fontSize: 18, marginBottom: 8 }}>
        Large text content
      </p>
      <p className="text-base" style={{ fontSize: 16, marginBottom: 8 }}>
        Regular text content
      </p>
      <p className="text-sm" style={{ fontSize: 14, color: "#6b7280" }}>
        Small text content
      </p>
    </div>

    {/* Tailwind Alert */}
    <div
      className="alert"
      style={{
        display: "flex",
        alignItems: "center",
        padding: 16,
        borderRadius: 8,
        backgroundColor: "#dbeafe",
        borderLeft: "4px solid #3b82f6",
        gap: 12,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: "50%",
          backgroundColor: "#3b82f6",
        }}
      ></div>
      <div style={{ flex: 1 }}>
        <span style={{ fontSize: 16 }}>
          This is a Tailwind-styled alert component
        </span>
      </div>
    </div>
  </div>
);

const ProductCard = withSkeleton(ProductCardBase);
const ProfileCardWithSkeleton = withSkeleton(ProfileCard);
const FlexLayoutExampleWithSkeleton = withSkeleton(FlexLayoutExample);
const TableExampleWithSkeleton = withSkeleton(TableExample);
const TailwindExampleWithSkeleton = withSkeleton(TailwindExample);

function Section() {
  const [loading, setLoading] = useState(true);
  const [currentDemo, setCurrentDemo] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const demos = [
    {
      title: "Product Grid with Custom Rules",
      content: (
        <section style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <h2>Featured Products</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 16,
            }}
          >
            <ProductCard />
            <ProductCard />
            <ProductCard />
          </div>
        </section>
      ),
    },
    {
      title: "Profile Cards with Avatar Template",
      content: (
        <section>
          <h2>Team Members</h2>
          <ProfileCardWithSkeleton />
          <ProfileCardWithSkeleton />
          <ProfileCardWithSkeleton />
        </section>
      ),
    },
    {
      title: "Flex Layout Preservation",
      content: (
        <section>
          <h2>Features Overview</h2>
          <FlexLayoutExampleWithSkeleton />
        </section>
      ),
    },
    {
      title: "Table Layout Detection",
      content: (
        <section>
          <h2>User Management</h2>
          <TableExampleWithSkeleton />
        </section>
      ),
    },
    {
      title: "Tailwind CSS Support",
      content: (
        <section>
          <h2>Tailwind Components</h2>
          <TailwindExampleWithSkeleton />
        </section>
      ),
    },
  ];

  const currentDemoContent = demos[currentDemo];

  // Zero-config skeletons while loading
  return (
    <div>
      <div
        style={{ marginBottom: 24, display: "flex", gap: 8, flexWrap: "wrap" }}
      >
        {demos.map((demo, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentDemo(index);
              setLoading(true);
              setTimeout(() => setLoading(false), 3000);
            }}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "1px solid #e5e7eb",
              backgroundColor: currentDemo === index ? "#3b82f6" : "white",
              color: currentDemo === index ? "white" : "#374151",
              cursor: "pointer",
            }}
          >
            {demo.title}
          </button>
        ))}
      </div>

      {useSkeleton(currentDemoContent.content, loading, {
        animation: "wave",
      })}
    </div>
  );
}

export default function App() {
  const devTools = useDevTools({ enabled: true });
  const [showControls, setShowControls] = useState(false);

  const customRules: Rule[] = [
    {
      selector: ".product-card",
      options: { template: "card" },
    },
    {
      selector: '[data-skeleton="profile"]',
      options: { template: "profile" },
    },
    {
      selector: ".profile",
      options: { template: "profile" },
    },
    {
      selector: ".card",
      options: { template: "card" },
    },
    {
      selector: ".alert",
      options: { shape: "rounded" as const, radius: 8 },
    },
    {
      selector: "table",
      options: { template: "table-row" },
    },
  ];

  return (
    <SkeletonProvider
      theme="system"
      animation="wave"
      strategy="preserve-layout"
      rules={customRules}
    >
      <DevToolsOverlay config={devTools.config} rulesEngine={undefined}>
        <div
          style={{
            maxWidth: 1200,
            margin: "40px auto",
            fontFamily: "system-ui, sans-serif",
            padding: "0 20px",
          }}
        >
          <header style={{ marginBottom: 40, textAlign: "center" }}>
            <h1
              style={{
                fontSize: 48,
                margin: "0 0 16px 0",
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              @auto-skeleton/react
            </h1>
            <p style={{ fontSize: 18, color: "#6b7280", margin: "0 0 24px 0" }}>
              Intelligent auto-detection skeleton loading with advanced features
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() => setShowControls(!showControls)}
                style={{
                  padding: "12px 24px",
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                  backgroundColor: showControls ? "#3b82f6" : "white",
                  color: showControls ? "white" : "#374151",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {showControls ? "Hide" : "Show"} Controls
              </button>

              <button
                onClick={devTools.toggleDevTools}
                style={{
                  padding: "12px 24px",
                  borderRadius: 8,
                  border: "1px solid #e5e7eb",
                  backgroundColor: devTools.config.enabled
                    ? "#10b981"
                    : "white",
                  color: devTools.config.enabled ? "white" : "#374151",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {devTools.config.enabled ? "Disable" : "Enable"} DevTools
              </button>
            </div>

            {devTools.config.enabled && (
              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  backgroundColor: "#f0f9ff",
                  borderRadius: 8,
                  fontSize: 14,
                  color: "#0369a1",
                }}
              >
                💡 DevTools enabled! Click elements to inspect, use Ctrl+Shift+D
                to toggle
              </div>
            )}
          </header>

          {showControls && (
            <div
              style={{
                marginBottom: 32,
                padding: 20,
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                backgroundColor: "#f9fafb",
              }}
            >
              <h3 style={{ margin: "0 0 16px 0" }}>DevTools Controls</h3>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <label
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <input
                    type="checkbox"
                    checked={devTools.config.showBoundingBoxes}
                    onChange={(e) =>
                      devTools.updateConfig({
                        showBoundingBoxes: e.target.checked,
                      })
                    }
                  />
                  Show Bounding Boxes
                </label>
                <label
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <input
                    type="checkbox"
                    checked={devTools.config.showElementInfo}
                    onChange={(e) =>
                      devTools.updateConfig({
                        showElementInfo: e.target.checked,
                      })
                    }
                  />
                  Show Element Info
                </label>
                <label
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <input
                    type="checkbox"
                    checked={devTools.config.showRuleMatches}
                    onChange={(e) =>
                      devTools.updateConfig({
                        showRuleMatches: e.target.checked,
                      })
                    }
                  />
                  Show Rule Matches
                </label>
              </div>
            </div>
          )}

          <Section />

          <footer
            style={{
              marginTop: 60,
              padding: 40,
              textAlign: "center",
              borderTop: "1px solid #e5e7eb",
            }}
          >
            <h3 style={{ margin: "0 0 16px 0" }}>New Features Demonstrated</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: 20,
                marginTop: 20,
              }}
            >
              <div
                style={{
                  padding: 16,
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                }}
              >
                <h4 style={{ color: "#3b82f6", margin: "0 0 8px 0" }}>
                  🎯 Rules Engine
                </h4>
                <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
                  Custom selectors and templates for precise skeleton matching
                </p>
              </div>
              <div
                style={{
                  padding: 16,
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                }}
              >
                <h4 style={{ color: "#10b981", margin: "0 0 8px 0" }}>
                  📐 Layout Preservation
                </h4>
                <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
                  Advanced grid and flex layout detection and preservation
                </p>
              </div>
              <div
                style={{
                  padding: 16,
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                }}
              >
                <h4 style={{ color: "#8b5cf6", margin: "0 0 8px 0" }}>
                  🧩 UI Adapters
                </h4>
                <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
                  Built-in support for MUI, Chakra UI, Ant Design, and Tailwind
                  CSS
                </p>
              </div>
              <div
                style={{
                  padding: 16,
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                }}
              >
                <h4 style={{ color: "#f59e0b", margin: "0 0 8px 0" }}>
                  🔍 DevTools
                </h4>
                <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
                  Interactive overlay for inspecting auto-detection
                </p>
              </div>
            </div>
          </footer>
        </div>
      </DevToolsOverlay>
    </SkeletonProvider>
  );
}
