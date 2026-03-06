## Preview

![Options Pricing UI](assets/ui.png)

# Options Pricing

A full-stack options pricing tool built with **Next.js** (frontend) and **Spring Boot** (backend). Currently implements the **Black-Scholes** model to price European call and put options.

---

## Tech Stack

| Layer    | Technology                         |
| -------- | ---------------------------------- |
| Frontend | Next.js 16, React 19, Tailwind CSS |
| Backend  | Spring Boot 4, Java 17, Maven      |

---

## Project Structure

options-pricing/
├── frontend/ # Next.js app
├── options-pricing-models/ # Spring Boot API
└── start.sh # Script to start both services

---

## Getting Started

### Prerequisites

- Java 17+
- Node.js 18+
- Git Bash (on Windows) or any bash-compatible terminal

### Run Both Services

```bash
bash start.sh

This starts:

Backend on http://localhost:8080
Frontend on http://localhost:3000
Press Ctrl+C to stop both.

API Reference
POST /black-scholes
Calculates the theoretical price of a European option using the Black-Scholes model.

Request Body

{
  "underlyingPrice": 100.0,
  "strikePrice": 105.0,
  "timeToExpiry": 1.0,
  "riskFreeRate": 0.05,
  "volatility": 0.2,
  "optionType": "CE"
}

```
