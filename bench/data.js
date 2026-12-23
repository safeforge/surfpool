window.BENCHMARK_DATA = {
  "lastUpdate": 1798047928420,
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
      }
    ]
  }
}