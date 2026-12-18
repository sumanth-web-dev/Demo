export interface ProductUserStory {
  id: string
  step: string
  title: string
  role: string
  problem: string
  solution: string
  metric: string
  screenshot: string
  screenshotAlt: string
  screenshotLabel: string
  layerTag: string
}

export interface Product {
  id: string
  name: string
  tagline: string
  category: string
  platform: string
  license: string
  description: string
  icon?: string
  gitUrl: string
  githubRepo: string
  fallbackDownloadUrl: string
  releasesPageUrl: string
  defaultVersion: string
  technologies: string[]
  userStories: ProductUserStory[]
}

export const products: Product[] = [
  {
    id: 'k-voice',
    name: 'K Voice',
    tagline: '100% Offline Private AI Voice Assistant for Android',
    category: 'On-Device Voice AI',
    platform: 'Android 10+',
    license: 'Apache-2.0',
    description:
      'An enterprise-grade, privacy-first on-device AI voice assistant engineered to run 100% offline in Airplane Mode without external API keys, cloud fallbacks, or remote telemetry.',
    icon: '/products/k-voice/icon.png',
    gitUrl: 'https://github.com/sumanth-ds/localAgent',
    githubRepo: 'sumanth-ds/localAgent',
    fallbackDownloadUrl: 'https://github.com/sumanth-ds/localAgent/releases/latest',
    releasesPageUrl: 'https://github.com/sumanth-ds/localAgent/releases/latest',
    defaultVersion: 'v1.0.1-build.56',
    technologies: [
      'React Native / Expo',
      'Sherpa-ONNX Zipformer',
      'llama.cpp (GGUF Q4_K)',
      'VITS / Piper TTS',
      'Hexagon NPU / Vulkan',
      'Encrypted SQLite',
    ],
    userStories: [
      {
        id: 'zero-cloud-privacy',
        step: '01',
        title: 'Zero-Cloud Privacy in Airplane Mode',
        role: 'Privacy-Conscious Mobile User',
        problem:
          'Cloud voice assistants upload sensitive voice audio, personal notes, and calendar context to remote servers—and fail completely without internet.',
        solution:
          'Audio capture, Sherpa-ONNX Zipformer STT, llama.cpp SLM reasoning, and VITS/Piper TTS execute 100% locally on Android silicon with zero network egress.',
        metric: '0 KB Cloud Egress',
        screenshot: '/products/k-voice/home.png',
        screenshotAlt: 'K Voice offline home screen with voice waveform',
        screenshotLabel: 'Offline Voice Home',
        layerTag: 'Zero-Egress Runtime',
      },
      {
        id: 'sub-second-turnaround',
        step: '02',
        title: 'Sub-Second Streaming Voice Turnaround',
        role: 'Hands-Free Multitasker',
        problem:
          'Waiting for an entire language model response to finish generating before speaking makes local voice assistants feel sluggish and unnatural.',
        solution:
          'A streaming SentenceChunker parses clauses as tokens arrive and feeds them directly into on-device TTS playback with barge-in support.',
        metric: '≤ 1200 ms TTFA',
        screenshot: '/products/k-voice/history.png',
        screenshotAlt: 'K Voice multi-turn conversation history screen',
        screenshotLabel: 'Conversation History',
        layerTag: 'SentenceChunker Pipeline',
      },
      {
        id: 'hardware-skills',
        step: '03',
        title: 'Hardware-Aware Acceleration & 14 Offline Skills',
        role: 'Daily Productivity User',
        problem:
          'Generic local models overheat mobile CPUs, drain battery, and lack structured integrations with device tools like notes, reminders, and calendars.',
        solution:
          'Automatically offloads layers across Qualcomm Hexagon NPU (HTP), Adreno/Mali GPU, and ARM NEON while routing intents across 14 offline skills and an encrypted Memory Vault.',
        metric: '14 Offline Skills',
        screenshot: '/products/k-voice/settings.png',
        screenshotAlt: 'K Voice model and hardware acceleration settings screen',
        screenshotLabel: 'Model & NPU Controls',
        layerTag: 'Hexagon NPU / GPU Offload',
      },
      {
        id: 'hitl-security',
        step: '04',
        title: 'Physical Human-in-the-Loop Safety',
        role: 'Enterprise & Security Operator',
        problem:
          'Autonomous AI agents executing calls, SMS messages, or file deletions without explicit user verification introduce unacceptable operational risk.',
        solution:
          'ConfirmationPolicy enforces physical touch confirmation on AgentActionCard for all Tier 3 (communication) and Tier 4 (destructive) actions.',
        metric: 'Tier 3/4 Touch Guard',
        screenshot: '/products/k-voice/home.png',
        screenshotAlt: 'K Voice secure action confirmation interface',
        screenshotLabel: 'Action Guardrail',
        layerTag: 'AgentActionCard Policy',
      },
    ],
  },
  {
    id: 'audiostream',
    name: 'AudioStream',
    tagline: 'Realtime Voice & Transcription Studio',
    category: 'Realtime Streaming AI',
    platform: 'Android & Web Studio',
    license: 'MIT',
    description:
      'A full-stack realtime voice and transcription studio connecting mobile and web clients to OpenAI’s Realtime WebSocket API with 24 kHz mono PCM16 streaming, live transcription, and Bearer JWT authentication.',
    gitUrl: 'https://github.com/sumanth-ds/AudioStream',
    githubRepo: 'sumanth-ds/AudioStream',
    fallbackDownloadUrl:
      'https://github.com/sumanth-ds/AudioStream/releases/latest/download/AudioStream-release.apk',
    releasesPageUrl: 'https://github.com/sumanth-ds/AudioStream/releases/latest',
    defaultVersion: 'v0.0.1-build.54',
    technologies: [
      'React + TypeScript',
      'FastAPI WebSockets',
      'AudioWorklet (24 kHz PCM16)',
      'Android Native',
      'Bearer JWT Auth',
      'OpenAI Realtime API',
    ],
    userStories: [
      {
        id: 'low-latency-pcm16',
        step: '01',
        title: '24 kHz PCM16 Low-Latency Audio Streaming',
        role: 'Live Voice & Studio User',
        problem:
          'Traditional request-response audio uploads introduce multi-second latency spikes that break natural conversational flow.',
        solution:
          'Captures microphone audio and downsamples to 24 kHz mono PCM16 via AudioWorklet and native Android audio capture, streaming input_audio_buffer.append frames continuously.',
        metric: '24 kHz Mono PCM16',
        screenshot: '/products/audiostream/mobile-home.png',
        screenshotAlt: 'AudioStream live transcript and floating mic dock',
        screenshotLabel: 'Live Transcript & Dock',
        layerTag: 'PCM16 WebSocket Stream',
      },
      {
        id: 'jwt-websocket-relay',
        step: '02',
        title: 'Authenticated Bearer JWT WebSocket Relay',
        role: 'Full-Stack Developer',
        problem:
          'Exposing upstream OpenAI Realtime API keys inside frontend bundles or mobile APKs creates critical credential leakage risks.',
        solution:
          'A FastAPI WebSocket relay (/ws/realtime) reads a user-configurable Bearer JWT from the initial auth frame and opens an authenticated upstream Realtime session.',
        metric: 'Zero Client Key Exposure',
        screenshot: '/products/audiostream/mobile-settings.jpg',
        screenshotAlt: 'AudioStream connection and Bearer JWT token settings',
        screenshotLabel: 'Connection & Auth',
        layerTag: 'FastAPI /ws/realtime Relay',
      },
      {
        id: 'live-transcript-dock',
        step: '03',
        title: 'Live Streaming Transcripts & Floating Dock',
        role: 'Mobile Field Operator',
        problem:
          'Users speaking in real-time sessions need instant visual confirmation of transcription accuracy and effortless one-tap mic control.',
        solution:
          'Streams real-time transcription directly onto a clean mobile interface with a floating action dock for instant connect, mute, and session status visibility.',
        metric: 'Real-Time Bi-Directional',
        screenshot: '/products/audiostream/mobile-home.png',
        screenshotAlt: 'AudioStream mobile floating dock and live transcript view',
        screenshotLabel: 'Floating Mic Dock',
        layerTag: 'Realtime Transcription UI',
      },
    ],
  },
]
