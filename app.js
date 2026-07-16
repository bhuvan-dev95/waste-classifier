/* EcoScan CSS Design System */
:root {
    --bg - color: #080b11;
    --panel - bg: rgba(16, 20, 32, 0.65);
    --panel - border: rgba(255, 255, 255, 0.08);
    --panel - shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    --text - primary: #f8fafc;
    --text - secondary: #94a3b8;
    --text - muted: #64748b;

    /* Accents & Channels */
    --primary: #10b981; /* Emerald */
    --primary - glow: rgba(16, 185, 129, 0.25);
    --indigo: #6366f1;
    --indigo - glow: rgba(99, 102, 241, 0.2);

    --red - ch: #f43f5e;
    --green - ch: #10b981;
    --blue - ch: #3b82f6;
    /* Category Bin Colors */
    --bin - plastic: #f59e0b; /* Yellow/Amber */
    --bin - paper: #3b82f6;   /* Blue */
    --bin - glass: #10b981;   /* Green */
    --bin - metal: #78716c;   /* Stone/Metal Grey */
    --bin - organic: #b45309; /* Brown */
    --bin - ewaste: #ec4899;  /* Pink/Magenta */
}
* {
    box- sizing: border - box;
margin: 0;
padding: 0;
font - family: 'Outfit', sans - serif;
}
body {
    background - color: var(--bg - color);
    color: var(--text - primary);
    min - height: 100vh;
    overflow - x: hidden;
    position: relative;
    padding: 1.5rem;
}
/* Background Glowing Orbs */
.glass - bg - decorations {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z - index: -1;
    overflow: hidden;
    pointer - events: none;
}
.glow - orb {
    position: absolute;
    border - radius: 50 %;
    filter: blur(140px);
    opacity: 0.15;
    mix - blend - mode: screen;
    animation: float 25s infinite alternate ease -in -out;
}
.orb - 1 {
    width: 45vw;
    height: 45vw;
    background: radial - gradient(circle, var(--primary) 0 %, transparent 70 %);
    top: -10 %;
    left: -10 %;
}
.orb - 2 {
    width: 50vw;
    height: 50vw;
    background: radial - gradient(circle, var(--indigo) 0 %, transparent 70 %);
    bottom: -15 %;
    right: -10 %;
    animation - delay: -5s;
}
.orb - 3 {
    width: 35vw;
    height: 35vw;
    background: radial - gradient(circle, #f43f5e 0 %, transparent 70 %);
    top: 40 %;
    left: 50 %;
    animation - delay: -10s;
}
@keyframes float {
    0 % { transform: translate(0, 0) scale(1); }
    100 % { transform: translate(8 %, 12 %) scale(1.15); }
}
/* Scrollbars */
:: -webkit - scrollbar {
    width: 6px;
    height: 6px;
}
:: -webkit - scrollbar - track {
    background: rgba(0, 0, 0, 0.1);
}
:: -webkit - scrollbar - thumb {
    background: rgba(255, 255, 255, 0.15);
    border - radius: 10px;
}
:: -webkit - scrollbar - thumb:hover {
    background: rgba(255, 255, 255, 0.3);
}
/* App Container */
.app - container {
    max - width: 1440px;
    margin: 0 auto;
    display: flex;
    flex - direction: column;
    gap: 1.5rem;
}
/* Glass Panel Styling */
.glass - panel {
    background: var(--panel - bg);
    border: 1px solid var(--panel - border);
    backdrop - filter: blur(16px);
    -webkit - backdrop - filter: blur(16px);
    border - radius: 18px;
    box - shadow: var(--panel - shadow);
    padding: 1.5rem;
    transition: transform 0.3s ease, border - color 0.3s ease;
}
/* Header HUD */
.app - header {
    display: flex;
    justify - content: space - between;
    align - items: center;
    padding: 1.2rem 2rem;
}
.brand {
    display: flex;
    align - items: center;
    gap: 0.8rem;
}
.logo - icon {
    display: flex;
    align - items: center;
    justify - content: center;
    width: 48px;
    height: 48px;
    background: linear - gradient(135deg, var(--primary) 0 %, var(--indigo) 100 %);
    border - radius: 12px;
    color: white;
    box - shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
}
.brand h1 {
    font - size: 1.6rem;
    font - weight: 800;
    letter - spacing: -0.5px;
    background: linear - gradient(135deg, #fff 40 %, var(--text - secondary) 100 %);
    -webkit - background - clip: text;
    -webkit - text - fill - color: transparent;
}
.tagline {
    font - size: 0.8rem;
    color: var(--text - secondary);
}
/* Gamification HUD */
.gamification - hud {
    display: flex;
    align - items: center;
    gap: 1.5rem;
}
.hud - stat {
    display: flex;
    flex - direction: column;
    align - items: flex - end;
}
.hud - label {
    font - size: 0.72rem;
    color: var(--text - muted);
    text - transform: uppercase;
    letter - spacing: 0.5px;
}
.hud - value {
    font - size: 1.3rem;
    font - weight: 700;
    color: var(--primary);
}
.hud - divider {
    width: 1px;
    height: 32px;
    background: var(--panel - border);
}
.hud - level - container {
    display: flex;
    flex - direction: column;
    gap: 0.3rem;
    width: 180px;
}
.hud - level - info {
    display: flex;
    justify - content: space - between;
    align - items: center;
}
.hud - level - info.hud - label {
    color: var(--text - secondary);
    font - weight: 500;
}
.hud - level - badge {
    font - size: 0.75rem;
    font - weight: 700;
    background: var(--indigo);
    padding: 1px 6px;
    border - radius: 4px;
    color: white;
}
.xp - bar - wrapper {
    width: 100 %;
    height: 8px;
    background: rgba(255, 255, 255, 0.08);
    border - radius: 4px;
    overflow: hidden;
    position: relative;
}
.xp - bar - fill {
    height: 100 %;
    background: linear - gradient(90deg, var(--indigo) 0 %, var(--primary) 100 %);
    border - radius: 4px;
    transition: width 0.4s cubic - bezier(0.1, 0.8, 0.2, 1);
}
.xp - text {
    position: absolute;
    right: 4px;
    bottom: -15px;
    font - size: 0.6rem;
    color: var(--text - muted);
}
/* Main Grid Layout */
.main - grid {
    display: grid;
    grid - template - columns: 1.1fr 1fr 1.1fr;
    gap: 1.5rem;
}
.grid - column {
    display: flex;
    flex - direction: column;
    gap: 1.5rem;
}
/* Common Card Header */
.card - header {
    display: flex;
    flex - direction: column;
    margin - bottom: 1.2rem;
    position: relative;
}
.card - header h2 {
    font - size: 1.15rem;
    font - weight: 600;
}
.card - header.step - num {
    position: absolute;
    top: -5px;
    right: 0;
    font - size: 1.8rem;
    font - weight: 900;
    color: rgba(255, 255, 255, 0.03);
    font - family: 'JetBrains Mono', monospace;
}
.card - header.subtitle {
    font - size: 0.75rem;
    color: var(--text - secondary);
    margin - top: 0.1rem;
}
/* COLUMN 1: Camera & Input */
.media - container {
    width: 100 %;
    aspect - ratio: 4 / 3;
    border - radius: 12px;
    background: rgba(0, 0, 0, 0.25);
    border: 1px dashed rgba(255, 255, 255, 0.12);
    overflow: hidden;
    display: flex;
    align - items: center;
    justify - content: center;
    position: relative;
    margin - bottom: 1.2rem;
}
.media - container img, 
.media - container video {
    width: 100 %;
    height: 100 %;
    object - fit: cover;
}
.upload - placeholder {
    display: flex;
    flex - direction: column;
    align - items: center;
    gap: 0.8rem;
    padding: 2rem;
    text - align: center;
    cursor: pointer;
    transition: color 0.3s;
}
.upload - title {
    font - size: 0.95rem;
    font - weight: 500;
}
.upload - subtitle {
    font - size: 0.75rem;
    color: var(--text - muted);
}
.custom - file - upload {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 6px 14px;
    border - radius: 8px;
    font - size: 0.8rem;
    cursor: pointer;
    transition: background 0.2s;
    font - weight: 500;
}
.custom - file - upload:hover {
    background: rgba(255, 255, 255, 0.12);
}
.custom - file - upload input[type = "file"] {
    display: none;
}
.bounce - anim {
    animation: bounce 2s infinite ease -in -out;
}
@keyframes bounce {
    0 %, 100 % { transform: translateY(0); }
    50 % { transform: translateY(-6px); }
}
/* Controls */
.controls - row {
    display: flex;
    gap: 0.8rem;
}
.btn {
    flex: 1;
    display: flex;
    align - items: center;
    justify - content: center;
    gap: 0.5rem;
    padding: 10px 16px;
    border - radius: 10px;
    font - size: 0.85rem;
    font - weight: 600;
    cursor: pointer;
    border: none;
    transition: all 0.2s cubic - bezier(0.4, 0, 0.2, 1);
}
.btn - primary {
    background: linear - gradient(135deg, var(--primary) 0 %, #059669 100 %);
    color: white;
    box - shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
}
.btn - primary:hover {
    transform: translateY(-1px);
    box - shadow: 0 6px 18px rgba(16, 185, 129, 0.35);
}
.btn - secondary {
    background: rgba(255, 255, 255, 0.06);
    color: var(--text - primary);
    border: 1px solid rgba(255, 255, 255, 0.1);
}
.btn - secondary:hover {
    background: rgba(255, 255, 255, 0.12);
}
.btn - sm {
    padding: 4px 10px;
    font - size: 0.72rem;
    border - radius: 6px;
}
/* Gallery Grid */
.gallery - grid {
    display: grid;
    grid - template - columns: repeat(3, 1fr);
    gap: 0.6rem;
}
.gallery - item {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border - radius: 10px;
    padding: 0.6rem;
    display: flex;
    flex - direction: column;
    align - items: center;
    gap: 0.3rem;
    cursor: pointer;
    transition: all 0.2s ease;
}
.gallery - item:hover {
    background: rgba(255, 255, 255, 0.07);
    border - color: rgba(255, 255, 255, 0.15);
    transform: translateY(-2px);
}
.gallery - icon {
    font - size: 1.5rem;
}
.gallery - name {
    font - size: 0.68rem;
    color: var(--text - secondary);
    font - weight: 500;
}
/* COLUMN 2: Algorithm pipeline step displays */
.pipeline - flow {
    display: flex;
    flex - direction: column;
    gap: 1.2rem;
}
.pipeline - step {
    display: flex;
    flex - direction: column;
    gap: 0.6rem;
}
.step - title - row {
    display: flex;
    align - items: center;
    gap: 0.5rem;
}
.step - badge {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--text - secondary);
    font - size: 0.65rem;
    font - weight: 600;
    padding: 2px 6px;
    border - radius: 4px;
    text - transform: uppercase;
}
.pipeline - step h3 {
    font - size: 0.85rem;
    font - weight: 500;
    color: var(--text - secondary);
}
.canvas - wrapper {
    display: flex;
    flex - direction: column;
    align - items: center;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border - radius: 10px;
    padding: 0.8rem;
    gap: 0.4rem;
}
.canvas - wrapper canvas {
    width: 96px;
    height: 96px;
    image - rendering: pixelated;
    background: #000;
    border - radius: 4px;
    border: 1px solid rgba(255, 255, 255, 0.1);
}
.canvas - row {
    display: grid;
    grid - template - columns: 1fr 1fr;
    gap: 0.8rem;
}
.canvas - caption {
    font - size: 0.65rem;
    color: var(--text - muted);
}
/* Extracted Features List */
.features - summary {
    background: rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.04);
    border - radius: 12px;
    padding: 1rem;
}
.features - summary h4 {
    font - size: 0.75rem;
    color: var(--text - secondary);
    margin - bottom: 0.8rem;
    font - family: 'JetBrains Mono', monospace;
}
.features - grid {
    display: flex;
    flex - direction: column;
    gap: 0.6rem;
}
.feature - item {
    display: grid;
    grid - template - columns: 1.1fr 1fr 0.5fr;
    align - items: center;
    font - size: 0.75rem;
}
.feature - label {
    color: var(--text - secondary);
}
.color - balance - bar {
    display: flex;
    gap: 6px;
    align - items: center;
}
.color - dot {
    width: 10px;
    height: 10px;
    border - radius: 50 %;
    opacity: 0.3;
    transition: opacity 0.3s;
}
.color - dot.red { background - color: var(--red - ch); }
.color - dot.green { background - color: var(--green - ch); }
.color - dot.blue { background - color: var(--blue - ch); }
.progress - bar - sm {
    width: 100 %;
    height: 5px;
    background: rgba(255, 255, 255, 0.06);
    border - radius: 10px;
    overflow: hidden;
}
.progress - bar - sm.bar - fill {
    height: 100 %;
    background: var(--indigo);
    border - radius: 10px;
    transition: width 0.3s cubic - bezier(0.1, 0.8, 0.2, 1);
}
.feature - value {
    text - align: right;
    font - family: 'JetBrains Mono', monospace;
    font - size: 0.7rem;
    color: var(--text - muted);
}
/* COLUMN 3: Decision & Output */
.result - display - wrapper {
    min - height: 220px;
    display: flex;
    align - items: center;
    justify - content: center;
}
.result - idle {
    display: flex;
    flex - direction: column;
    align - items: center;
    gap: 1rem;
    color: var(--text - muted);
    font - size: 0.85rem;
    position: relative;
}
.radar - scan {
    width: 60px;
    height: 60px;
    border - radius: 50 %;
    border: 2px solid rgba(16, 185, 129, 0.2);
    position: relative;
    overflow: hidden;
}
.radar - scan::after {
    content: '';
    position: absolute;
    width: 100 %;
    height: 100 %;
    background: conic - gradient(from 0deg, var(--primary) 0 %, transparent 45 %);
    border - radius: 50 %;
    animation: rotate - radar 2.5s infinite linear;
}
@keyframes rotate - radar {
    0 % { transform: rotate(0deg); }
    100 % { transform: rotate(360deg); }
}
.result - active {
    display: flex;
    flex - direction: column;
    align - items: center;
    width: 100 %;
    gap: 1.2rem;
    animation: scale - up 0.35s cubic - bezier(0.34, 1.56, 0.64, 1);
}
@keyframes scale - up {
    0 % { transform: scale(0.92); opacity: 0; }
    100 % { transform: scale(1); opacity: 1; }
}
.confidence - donut - wrapper {
    position: relative;
    width: 90px;
    height: 90px;
}
.donut - svg {
    transform: rotate(-90deg);
}
.donut - bg {
    fill: none;
    stroke: rgba(255, 255, 255, 0.06);
    stroke - width: 8;
}
.donut - fill {
    fill: none;
    stroke: var(--primary);
    stroke - width: 8;
    stroke - linecap: round;
    transition: stroke - dashoffset 0.8s ease -in -out, stroke 0.3s;
}
.donut - inner {
    position: absolute;
    top: 50 %;
    left: 50 %;
    transform: translate(-50 %, -50 %);
    display: flex;
    flex - direction: column;
    align - items: center;
}
.confidence - pct {
    font - size: 1.15rem;
    font - weight: 700;
}
.confidence - lbl {
    font - size: 0.52rem;
    color: var(--text - muted);
    text - transform: uppercase;
}
.category - heading {
    display: flex;
    align - items: center;
    gap: 0.5rem;
}
.category - emoji {
    font - size: 1.8rem;
}
.category - heading h3 {
    font - size: 1.5rem;
    font - weight: 700;
    letter - spacing: -0.5px;
}
/* Disposal Guide Card */
.disposal - card {
    width: 100 %;
    background: rgba(0, 0, 0, 0.15);
    border - radius: 12px;
    padding: 0.8rem;
    display: flex;
    flex - direction: column;
    gap: 0.5rem;
    border: 1px solid rgba(255, 255, 255, 0.03);
}
.disposal - row {
    display: flex;
    justify - content: space - between;
    font - size: 0.78rem;
}
.disp - label {
    color: var(--text - secondary);
}
.disp - value {
    font - weight: 600;
}
.badge {
    padding: 1px 6px;
    border - radius: 4px;
    font - size: 0.72rem;
    text - transform: uppercase;
}
.badge - recyclable - yes {
    background: rgba(16, 185, 129, 0.12);
    color: var(--primary);
    border: 1px solid rgba(16, 185, 129, 0.2);
}
.badge - recyclable - no {
    background: rgba(244, 63, 94, 0.12);
    color: var(--red - ch);
    border: 1px solid rgba(244, 63, 94, 0.2);
}
.badge - bin - plastic {
    background: rgba(245, 158, 11, 0.15);
    color: #fbbf24;
    border: 1px solid rgba(245, 158, 11, 0.3);
}
.badge - bin - paper {
    background: rgba(59, 130, 246, 0.15);
    color: #60a5fa;
    border: 1px solid rgba(59, 130, 246, 0.3);
}
.badge - bin - glass {
    background: rgba(16, 185, 129, 0.15);
    color: #34d399;
    border: 1px solid rgba(16, 185, 129, 0.3);
}
.badge - bin - metal {
    background: rgba(120, 113, 108, 0.15);
    color: #cbd5e1;
    border: 1px solid rgba(120, 113, 108, 0.3);
}
.badge - bin - organic {
    background: rgba(180, 83, 9, 0.15);
    color: #fb923c;
    border: 1px solid rgba(180, 83, 9, 0.3);
}
.badge - bin - e - waste {
    background: rgba(236, 72, 153, 0.15);
    color: #f472b6;
    border: 1px solid rgba(236, 72, 153, 0.3);
}
.disposal - tip - box {
    margin - top: 0.4rem;
    padding - top: 0.4rem;
    border - top: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    flex - direction: column;
    gap: 0.2rem;
}
.tip - title {
    font - size: 0.65rem;
    font - weight: 700;
    color: var(--indigo);
    text - transform: uppercase;
}
.disposal - tip - box p {
    font - size: 0.75rem;
    color: var(--text - secondary);
    line - height: 1.3;
}
/* XP Gained Alert */
.xp - gain - alert {
    display: flex;
    align - items: center;
    gap: 0.5rem;
    background: rgba(16, 185, 129, 0.08);
    border: 1px solid rgba(16, 185, 129, 0.15);
    border - radius: 10px;
    padding: 6px 12px;
}
.xp - gain - number {
    font - size: 0.85rem;
    font - weight: 700;
    color: var(--primary);
}
.xp - gain - desc {
    font - size: 0.7rem;
    color: var(--text - secondary);
}
/* Scoring List */
.scores - list {
    display: flex;
    flex - direction: column;
    gap: 0.6rem;
}
.score - row - item {
    display: flex;
    align - items: center;
    gap: 0.6rem;
    font - size: 0.75rem;
    opacity: 0.6;
    transition: opacity 0.3s, transform 0.3s;
}
.score - row - item.winner {
    opacity: 1;
    font - weight: 600;
}
.score - cat - name {
    width: 60px;
    color: var(--text - secondary);
}
.score - slider - track {
    flex: 1;
    height: 6px;
    background: rgba(255, 255, 255, 0.05);
    border - radius: 10px;
    overflow: hidden;
}
.score - slider - fill {
    height: 100 %;
    width: 0 %;
    border - radius: 10px;
    background: var(--text - muted);
    transition: width 0.4s cubic - bezier(0.1, 0.8, 0.2, 1), background - color 0.3s;
}
/* Dynamic colors for scoring rows */
.score - row - item[data - cat="Plastic"].winner.score - slider - fill { background: var(--bin - plastic); }
.score - row - item[data - cat="Paper"].winner.score - slider - fill { background: var(--bin - paper); }
.score - row - item[data - cat="Glass"].winner.score - slider - fill { background: var(--bin - glass); }
.score - row - item[data - cat="Metal"].winner.score - slider - fill { background: var(--bin - metal); }
.score - row - item[data - cat="Organic"].winner.score - slider - fill { background: var(--bin - organic); }
.score - row - item[data - cat="E-Waste"].winner.score - slider - fill { background: var(--bin - ewaste); }
.score - val {
    width: 32px;
    text - align: right;
    font - family: 'JetBrains Mono', monospace;
    font - size: 0.72rem;
    color: var(--text - muted);
}
.score - row - item.winner.score - val {
    color: var(--text - primary);
}
/* FOOTER CONSOLE */
.app - footer {
    display: flex;
    flex - direction: column;
    gap: 0.6rem;
    padding: 1rem 1.5rem;
}
.debug - panel - header {
    display: flex;
    justify - content: space - between;
    align - items: center;
}
.debug - panel - header h3 {
    font - size: 0.8rem;
    text - transform: uppercase;
    letter - spacing: 0.5px;
    color: var(--text - secondary);
}
.btn - clear {
    background: transparent;
    border: none;
    color: var(--text - muted);
    cursor: pointer;
    font - size: 0.72rem;
}
.btn - clear:hover {
    color: var(--text - primary);
}
.console - box {
    background: rgba(0, 0, 0, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border - radius: 8px;
    padding: 0.8rem;
    font - family: 'JetBrains Mono', monospace;
    font - size: 0.72rem;
    max - height: 120px;
    overflow - y: auto;
    display: flex;
    flex - direction: column;
    gap: 4px;
    line - height: 1.4;
}
.console - line {
    color: var(--text - secondary);
}
.console - line.system {
    color: var(--indigo);
}
.console - line.success {
    color: var(--primary);
}
.console - line.calc {
    color: #eab308;
}
/* Floating Particle Animations */
.floating - xp - container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer - events: none;
    z - index: 9999;
}
.xp - bubble {
    position: absolute;
    color: var(--primary);
    font - weight: 800;
    font - size: 1.4rem;
    text - shadow: 0 0 8px rgba(16, 185, 129, 0.5);
    animation: bubbleUp 1.2s cubic - bezier(0.25, 1, 0.5, 1) forwards;
}
@keyframes bubbleUp {
    0 % { transform: translateY(0) scale(0.6); opacity: 0; }
    20 % { opacity: 1; }
    100 % { transform: translateY(-70px) scale(1.1); opacity: 0; }
}
/* Hide helper classes */
.hidden {
    display: none!important;
}
/* Responsiveness */
@media(max - width: 1200px) {
    .main - grid {
        grid - template - columns: 1fr 1fr;
    }
    .right - column {
        grid - column: span 2;
    }
}
@media(max - width: 768px) {
    .main - grid {
        grid - template - columns: 1fr;
    }
    .right - column, .middle - column, .left - column {
        grid - column: span 1;
    }
    .app - header {
        flex - direction: column;
        gap: 1rem;
        align - items: flex - start;
    }
    .gamification - hud {
        width: 100 %;
        justify - content: space - between;
    }
}
