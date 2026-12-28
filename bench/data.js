window.BENCHMARK_DATA = {
  "lastUpdate": 1798492764202,
  "repoUrl": "https://github.com/safeforge/surfpool",
  "entries": {
    "surfpool throughput": [
      {
        "commit": {
          "author": {
            "email": "113476981+aek676@users.noreply.github.com",
            "name": "Anass El Jabiry Kaddir",
            "username": "aek676"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7e15372746640541dae078feb9ebfd1a7fabec3",
          "message": "fix(core): return processed statuses from getSignatureStatuses (#961)",
          "timestamp": "2026-12-23T09:54:15-05:00",
          "tree_id": "4fe6c474a3f90cdb5b256d53ffb8300ef05116db",
          "url": "https://github.com/safeforge/surfpool/commit/f7e15372746640541dae078feb9ebfd1a7fabec3"
        },
        "date": 1798047927685,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "gpa/rps",
            "value": 76.4,
            "range": "68.8..78.8",
            "unit": "req/s"
          },
          {
            "name": "reads/rps",
            "value": 9674,
            "range": "9493.5..10030.7",
            "unit": "req/s"
          },
          {
            "name": "send_tx_default/send_rate",
            "value": 1808.2,
            "range": "1739.3..1828.5",
            "unit": "tx/s"
          },
          {
            "name": "send_tx_default/tps_confirmed",
            "value": 1765.5355738537553,
            "range": "1692.6..1782.9",
            "unit": "tx/s"
          },
          {
            "name": "send_tx_no_profiling/send_rate",
            "value": 1809,
            "range": "1797.1..1890.4",
            "unit": "tx/s"
          },
          {
            "name": "send_tx_no_profiling/tps_confirmed",
            "value": 1761.1040006734493,
            "range": "1756.6..1839.1",
            "unit": "tx/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da7dbcd8d5d6106fcac009b4cc1c466785e5ff6b",
          "message": "chore(release): publish v1.12.0 (#1037)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-23T16:30:12-05:00",
          "tree_id": "63ec0268f41fc707814016dae283242fe5a0a9f2",
          "url": "https://github.com/safeforge/surfpool/commit/da7dbcd8d5d6106fcac009b4cc1c466785e5ff6b"
        },
        "date": 1798492763656,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "gpa/rps",
            "value": 110.2,
            "range": "109.7..110.7",
            "unit": "req/s"
          },
          {
            "name": "reads/rps",
            "value": 9384.8,
            "range": "9273.8..9456.8",
            "unit": "req/s"
          },
          {
            "name": "send_tx_default/send_rate",
            "value": 1708.1,
            "range": "1699.9..1758.9",
            "unit": "tx/s"
          },
          {
            "name": "send_tx_default/tps_confirmed",
            "value": 1666.603902245973,
            "range": "1655.1..1714.0",
            "unit": "tx/s"
          },
          {
            "name": "send_tx_no_profiling/send_rate",
            "value": 1760,
            "range": "1755.4..1773.3",
            "unit": "tx/s"
          },
          {
            "name": "send_tx_no_profiling/tps_confirmed",
            "value": 1714.8236342996822,
            "range": "1712.1..1727.5",
            "unit": "tx/s"
          }
        ]
      }
    ]
  }
}