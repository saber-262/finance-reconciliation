import { getHealth } from "@/lib/api";

export default async function Home() {
  const health = await getHealth();

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ fontSize: 32, fontWeight: 700 }}>Finance Reconciliation</h1>

      <section style={{ marginTop: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
          API Health
        </h2>

        <pre
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 16,
            overflowX: "auto",
          }}
        >
          {JSON.stringify(health, null, 2)}
        </pre>
      </section>
    </main>
  );
}
