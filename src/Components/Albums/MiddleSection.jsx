// ConfigSectionRenderer.jsx

export function ConfigSectionRenderer({ section }) {
  const { title, highlight, variant, data } = section;

  return (
    <section style={{ marginBottom: "40px" }}>
      {/* Universal Header */}
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-semibold">
          {title} <span className="font-semibold text-accent">{highlight}</span>
        </h2>
      </div>

      {/* Conditional Layout Engine */}
      {variant === "table" ? (
        /* Render Table Layout for 'table' variant */
        <table className="w-full border-collapse">
          <tbody>
            {data.map((item, idx) => (
              <tr key={idx} className="border border-b">
                <td className="p-2">#{idx + 1}</td>
                <td className="flex items-center gap-2 p-2">
                  <img src={item.image} className="w-10 h-10 rounded" />
                  <div>{item.title}</div>
                </td>
                <td>{item.album}</td>
                <td>{item.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        /* Render Card Grid Layout for all other variants */
        <div className="flex overflow-x-auto gap-xl">
          {data.map((item, idx) => (
            <div key={idx} className={`card-variant-${variant}`}>
              {/* Dynamic Styling Based on Variant */}
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width:
                    variant === "wide"
                      ? "220px"
                      : variant === "circle"
                        ? "100px"
                        : "140px",
                  height:
                    variant === "wide"
                      ? "120px"
                      : variant === "circle"
                        ? "100px"
                        : "140px",
                  borderRadius: variant === "circle" ? "50%" : "12px",
                  objectFit: "cover",
                }}
              />
              <h4 className="mt-2 mb-[2px] font-base ">{item.title}</h4>
              {item.subtitle && (
                <p className="text-muted text-md">{item.subtitle}</p>
              )}
              {item.extra && (
                <small className="text-muted text-md">{item.extra}</small>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
