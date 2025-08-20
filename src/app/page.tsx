"use client";
import styles from "./page.module.css";

export default function Dashboard() {
  // Mock data
  const tokenDict = {
    all: {
      total_tokens: 516,
      prompt_tokens: 485,
      completion_tokens: 31,
      successful_requests: 2,
      total_cost: 0.0015225,
      time_taken_in_seconds: 5.088604211807251,
    },
  };

  const requestMetadata = {
    user_id: "123",
    request_id: "456454",
  };

  const {
    total_tokens,
    prompt_tokens,
    completion_tokens,
    successful_requests,
    total_cost,
    time_taken_in_seconds,
  } = tokenDict.all;

  const promptPercentage = (prompt_tokens / total_tokens) * 100;
  const completionPercentage = (completion_tokens / total_tokens) * 100;

  return (
    <main className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <h2>User Logger Dashboard</h2>
        <span>User: <b>#{requestMetadata.user_id}</b></span>
      </header>

      {/* Top Cards */}
      <section className={styles.cards}>
        <div className={styles.card}>
          <h3>Total Tokens</h3>
          <p><b>{total_tokens}</b></p>
        </div>
        <div className={styles.card}>
          <h3>Prompt Tokens</h3>
          <p><b>{prompt_tokens}</b></p>
        </div>
        <div className={styles.card}>
          <h3>Completion Tokens</h3>
          <p><b>{completion_tokens}</b></p>
        </div>
        <div className={styles.card}>
          <h3>Successful Requests</h3>
          <p><b>{successful_requests}</b></p>
        </div>
      </section>

      {/* Middle Section */}
      <section className={styles.middle}>
        {/* Donut Chart */}
        <div className={styles.chartBox}>
          <h3>Token Distribution</h3>
          <div
            className={styles.donut}
            style={{
              background: `conic-gradient(#4e79ff ${promptPercentage}%, #9c6bff ${promptPercentage}% ${promptPercentage + completionPercentage}%)`,
            }}
          ></div>
          <div className={styles.legend}>
            <span className={styles.prompt}>● Prompt Tokens</span>
            <span className={styles.completion}>● Completion Tokens</span>
          </div>
        </div>

        {/* Metadata + Cost/Time */}
        <div className={styles.metaColumn}>
          <div className={styles.metaBox}>
            <h3>Request Metadata</h3>
            <p>User ID: <b>{requestMetadata.user_id}</b></p>
            <p>Request ID: <b>{requestMetadata.request_id}</b></p>
          </div>

          <div className={styles.metaBox}>
            <h3>Summary</h3>
            <p><b>Total Cost:</b> ${total_cost.toFixed(4)}</p>
            <p><b>Time Taken:</b> {time_taken_in_seconds.toFixed(2)}s</p>
          </div>
        </div>
      </section>
    </main>
  );
}
