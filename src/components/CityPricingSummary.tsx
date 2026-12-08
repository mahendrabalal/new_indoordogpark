interface CityPricingSummaryProps {
  cityName: string;
}

export default function CityPricingSummary({ cityName }: CityPricingSummaryProps) {
  return (
    <aside
      className="city-pricing-summary"
      aria-labelledby="city-pricing-title"
      style={{
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: '2rem',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
      }}
    >
      <h3 id="city-pricing-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#0f172a' }}>
        Check admission and rules in {cityName}
      </h3>
      <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
        Day passes, memberships, and vaccination requirements vary by venue. Review any pricing details on the individual listing, then confirm current rates and entry rules directly with the venue before visiting.
      </p>
    </aside>
  );
}
