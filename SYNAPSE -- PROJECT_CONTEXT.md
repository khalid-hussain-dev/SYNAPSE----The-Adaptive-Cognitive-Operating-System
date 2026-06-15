# SYNAPSE — Project Context for Codex

## 1. PROJECT OVERVIEW

SYNAPSE is an AI-powered Adaptive Cognitive Operating System designed to enhance human productivity through dynamic user interface adaptation, cognitive load optimization, and behavioral intelligence.

It is not a traditional productivity app — it is an interactive environment that continuously adapts its interface based on user behavior, workload, focus level, and contextual data.

The system integrates Human-Computer Interaction (HCI) principles with AI-driven behavioral analysis using DeepSeek API.

---

## 2. CORE DESIGN PRINCIPLE

> The system adapts to the user — the user does not adapt to the system.

All development decisions must prioritize:
- cognitive load reduction
- usability optimization
- adaptive interface behavior
- minimal friction interaction design

---

## 3. SYSTEM ARCHITECTURE

### 3.1 Frontend (UI Layer)
Tech: React + TailwindCSS + Framer Motion

Responsibilities:
- render SYNAPSE interface
- display adaptive dashboard
- manage UI animations and transitions
- support multiple modes (Focus, Study, Calm, Deep Work)

---

### 3.2 Interaction Engine
Responsible for:
- tracking user interactions
- logging behavior patterns
- detecting task switching frequency
- monitoring session activity

Outputs:
- behavioral metrics
- UI adaptation triggers

---

### 3.3 Cognitive Intelligence Layer (AI)

API: DeepSeek API

Responsibilities:
- analyze user behavior patterns
- generate productivity insights
- detect cognitive overload
- suggest UI adaptations
- provide contextual recommendations

Example Outputs:
- "User shows high task-switching frequency"
- "Recommend Focus Mode activation"
- "Suggest reducing UI complexity"

---

### 3.4 Adaptation Engine

Core logic system that:
- receives AI + interaction signals
- determines UI state changes
- modifies layout configuration dynamically

Controls:
- widget visibility
- layout density
- color theme
- animation intensity
- mode switching

---

### 3.5 Data Layer

Stores:
- user sessions
- interaction logs
- productivity history
- AI analysis results

Storage: localStorage / IndexedDB (initial phase)

---

## 4. CORE FEATURES

### 4.1 Adaptive Cognitive Dashboard
Dynamic dashboard that:
- reorganizes widgets automatically
- highlights priority tasks
- reduces clutter during high workload

---

### 4.2 Neural Focus Mode
Immersive mode that:
- minimizes distractions
- simplifies UI
- enhances focus environment
- activates calm visual theme

---

### 4.3 AI Cognitive Assistant
Powered by DeepSeek API:
- analyzes user behavior
- provides productivity insights
- suggests improvements
- detects burnout risks

---

### 4.4 Dynamic Workspace Modes

Supported modes:
- Study Mode
- Deep Work Mode
- Creative Mode
- Minimal Mode
- Presentation Mode

Each mode modifies:
- layout structure
- UI density
- animations
- color themes

---

### 4.5 Emotional UX Layer
System adapts UI based on inferred user state:
- high stress → calm UI
- low productivity → motivational UI
- deep focus → minimal UI

---

## 5. AI INTEGRATION RULES

### 5.1 When to Call DeepSeek API
- after significant user activity
- after session completion
- when task switching exceeds threshold
- when user enters focus session

---

### 5.2 AI Output Constraints
AI responses MUST be:
- structured JSON
- deterministic
- short and actionable
- UI-adaptation focused

Example:
```json
{
  "focus_level": "low",
  "recommendation": "activate_focus_mode",
  "ui_changes": {
    "reduce_widgets": true,
    "increase_focus_panel": true
  }
}