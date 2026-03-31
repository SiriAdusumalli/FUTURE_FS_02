function StatsCards({ leads }) {
  const total = leads.length;
  const contacted = leads.filter((lead) => lead.status === "contacted").length;
  const converted = leads.filter((lead) => lead.status === "converted").length;

  return (
    <section className="stats-grid">
      <article className="stat-card">
        <p className="stat-label">Total Leads</p>
        <h3>{total}</h3>
      </article>
      <article className="stat-card">
        <p className="stat-label">Contacted</p>
        <h3>{contacted}</h3>
      </article>
      <article className="stat-card">
        <p className="stat-label">Converted</p>
        <h3>{converted}</h3>
      </article>
    </section>
  );
}

export default StatsCards;

