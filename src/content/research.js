export const research = [
  {
    title: 'Poisoning-Resistant Federated Intrusion Detection System: An Adaptive Multi-Layered Defense Approach',
    venue: 'IEEE International Conference on AI and Security for Industrial IoT Systems (AI-SIIS 2026)',
    date: '24–26 September 2026 · Hyderabad, India',
    summary: 'Our team developed PR-FIDS to keep a shared intrusion detection model reliable when some participants submit malicious updates. We paired a CNN-LSTM detector with an adaptive honeypot that evaluates each update against a changing performance baseline.',
    result: 'On NSL-KDD, with 3 of 10 clients acting maliciously, PR-FIDS restored accuracy to the attack-free baseline of about 77% in both label-flipping and backdoor tests. The defense added roughly 16.5% computational overhead per training round.',
    paper: './published-paper.pdf',
    certificate: './aisiis_cert.pdf',
    preview: './aisiis-preview.png',
  },
]
