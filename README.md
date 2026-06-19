# Greenhouse OS - IoT Automation Platform

**Status:** Phase 1 MVP Complete | **Version:** 1.0.0 | **Date:** February 16, 2026

An intelligent IoT automation platform that leverages AI-driven decision-making to optimize greenhouse operations. The system monitors environmental conditions across multiple zones and automatically triggers actions to maintain optimal growing conditions.

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Quick Start](#quick-start)
- [Deployment Options](#deployment-options)
- [Project Structure](#project-structure)
- [Backend Services](#backend-services)
- [API Overview](#api-overview)
- [Frontend Dashboard](#frontend-dashboard)
- [MQTT Integration](#mqtt-integration)
- [Security](#security)
- [Testing](#testing)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Greenhouse OS provides real-time environmental monitoring, AI-powered automation, and a modern dashboard interface for greenhouse management. It is designed for multi-zone operations with support for diverse sensor types and actuator control.

### Key Features

- **Real-time Telemetry** - Monitor temperature, humidity, soil moisture, CO2, and other environmental metrics across multiple zones
- **AI-Powered Decisions** - Google Gemini integration for intelligent automation rule evaluation and decision making
- **Event-Driven Automation** - Rule engine that triggers actions based on sensor thresholds, time schedules, and AI analysis
- **IoT Device Management** - Register, configure, and manage IoT devices with MQTT communication and device shadow support
- **Zone Management** - Organize greenhouses into zones with independent monitoring and control
- **Alert System** - Configurable alerts for out-of-range conditions with severity levels
- **Action Dispatcher** - Execute automated actions including irrigation, ventilation, heating, and custom actuator commands
- **Solution Marketplace** - Pre-built automation solutions for rapid deployment
- **Kiosk Interface** - Touch-screen dashboard for on-site monitoring with no authentication required
- **Memory & Trends** - Historical data storage with retention policies and trend analysis
- **Role-Based Access** - Farmer, admin, and kiosk roles with different permission levels

---

## Architecture

Greenhouse OS follows a microservices-inspired architecture with a monolith backend that separates concerns through dedicated service modules.

```
                    +------------------+
                    |   Frontend       |
                    |  Next.js 16      |
                    |  Port 3000       |
                    +--------+---------+
                             |
                    REST API | WebSocket
                             |
                    +--------v---------+
                    |   Backend        |
                    |  Express 4.18    |
                    |  Port 2500       |
                    +--------+---------+
                             |
          +------------------+------------------+
          |                  |                  |
+---------v------+  +-------v-------+  +-------v-------+
|   MongoDB 7.5  |  |   MQTT 5.0    |  |   Redis 7     |
|   (Primary DB) |  |  (Mosquitto)  |  |   (Session)   |
+----------------+  +-------+-------+  +---------------+
                            |
                   +--------v--------+
                   |   IoT Devices   |
                   |  (Sensors/      |
                   |   Actuators)    |
                   +-----------------+
```

### Data Flow

1. IoT sensors publish telemetry data to MQTT topics
2. Backend MQTT client subscribes to all topics and ingests sensor readings
3. Telemetry is validated, enriched, and stored in MongoDB via TelemetryIngestionService
4. EventAutomationService evaluates incoming telemetry against configured rules
5. Rules can trigger automated actions, AI analysis, or alert generation
6. Frontend dashboard queries REST API for real-time and historical data
7. WebSocket connections provide live updates for dashboard views

---

## Technology Stack

| Layer          | Technology                               |
| -------------- | ---------------------------------------- |
| Runtime        | Node.js 22 LTS                           |
| Backend        | Express 4.18                             |
| Frontend       | Next.js 16.1, React 19, TypeScript 5     |
| Database       | MongoDB 7.5 Atlas (Mongoose 7.5 ODM)     |
| Message Queue  | MQTT 5.0 (Eclipse Mosquitto)             |
| AI/LLM         | Google Gemini 2.0 Flash                  |
| Cache/Session  | Redis 7 Alpine                           |
| Authentication | JWT (jsonwebtoken) + bcryptjs            |
| Logging        | Pino                                     |
| Validation     | Joi, express-validator                   |
| UI Components  | Radix UI, Tailwind CSS 4, Lucide icons   |
| Charts/Maps    | Recharts, Leaflet (react-leaflet)        |
| Data Fetching  | TanStack React Query 5, Axios           |
| Container      | Docker, Docker Compose                   |

---

## Quick Start

### Prerequisites

- Node.js 22 LTS or higher
- MongoDB 7.5 (Atlas or local instance)
- MQTT Broker (Mosquitto)
- Google Gemini API Key

### Local Development Setup

```bash
# 1. Clone the repository
git clone https://github.com/SshgurkiratSingh/CU-Hackathon.git
cd CU-Hackathon

# 2. Configure environment
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY and other credentials

# 3. Install backend dependencies
cd backend
npm install

# 4. Start the backend server
npm start
```

The backend API will be available at `http://localhost:2500`.

For health check:

```bash
curl http://localhost:2500/health
```

Expected response:

```json
{
  "status": "healthy",
  "timestamp": "2026-06-19T16:30:00.000Z",
  "uptime": 1234
}
```

### Frontend Development

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`.

Configure the backend API URL by creating `frontend/.env.local`:

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:2500
```

---

## Deployment Options

### Docker Compose (Recommended for Production)

The project includes a complete Docker Compose stack with MongoDB, Redis, Mosquitto MQTT, and the backend service.

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f backend

# Stop all services
docker compose down

# Full reset (removes volumes)
docker compose down -v
```

Services exposed by Docker Compose:

| Service   | Internal Port | External Port |
| --------- | ------------- | ------------- |
| MongoDB   | 27017         | 27017         |
| Redis     | 6379          | 6379          |
| Mosquitto | 1883          | 1883          |
| Backend   | 4000          | 4000          |

### Automated Setup Script

```bash
# Run the comprehensive setup script
bash setup.sh
```

This script handles:
- Environment file creation from template
- Docker availability verification
- Node.js version check
- npm dependency installation
- Docker Compose service startup
- Health check verification

### Development Startup Script

```bash
# Run the development startup script
bash start-dev.sh
```

This script handles:
- MongoDB startup (if installed locally)
- Redis startup (if installed locally)
- MQTT broker startup (if installed locally)
- npm dependency installation check
- Backend server startup with health check
- Service status summary

---

## Project Structure

```
CU-Hackathon/
├── docs/                          # Documentation
│   ├── project/                   # Project overview
│   ├── setup/                     # Installation guides
│   ├── api/                       # API reference
│   └── development/               # Development guide
│
├── backend/                       # Node.js/Express backend
│   ├── src/
│   │   ├── services/              # Business logic services (8)
│   │   ├── routes/                # API route modules (14)
│   │   ├── schemas/               # MongoDB data models (8)
│   │   ├── middleware/            # Auth & authorization
│   │   └── index.js               # Application entry point
│   ├── docs/                      # Backend-specific docs
│   ├── package.json
│   └── .env
│
├── frontend/                      # Next.js frontend
│   ├── src/
│   │   ├── app/                   # App router pages
│   │   │   ├── dashboard/        # Dashboard pages (15 routes)
│   │   │   └── debug/            # Debug/simulator pages
│   │   ├── components/           # Shared components
│   │   │   ├── dashboard/        # Dashboard-specific components
│   │   │   ├── logic-builder/    # Rule/automation builder
│   │   │   └── ui/               # Base UI components
│   │   ├── config/               # App configuration
│   │   ├── hooks/                # Custom React hooks
│   │   ├── lib/                  # Utilities and API client
│   │   ├── providers/            # React context providers
│   │   └── types/                # TypeScript type definitions
│   ├── public/                   # Static assets
│   └── package.json
│
├── docker-compose.yml             # Docker Compose configuration
├── Dockerfile                     # Backend Docker image
├── setup.sh                       # Automated setup script
├── start-dev.sh                   # Development startup script
├── start-simple.sh                # Simple startup script
├── install-deps.sh                # Dependency installation script
├── verify-system.sh               # System verification script
├── test-api.sh                    # API testing script
├── publish-mqtt.sh                # MQTT message publishing script
├── .env.example                   # Environment variable template
└── CHANGELOG.md                   # Release changelog
```

---

## Backend Services

The backend implements a service-oriented architecture with 8 core services:

| Service                    | Responsibility                                           |
| -------------------------- | -------------------------------------------------------- |
| `TelemetryIngestionService` | Ingests sensor data from MQTT, validates, stores with configurable intervals and retention |
| `EventAutomationService`   | Evaluates telemetry against rules, triggers actions and alerts |
| `LogicEngine`              | Core automation rule engine with AI decision integration   |
| `GeminiService`            | Google Gemini AI client for natural language analysis and decision making |
| `ActionDispatcher`         | Executes automated actions (irrigation, ventilation, etc.) via MQTT |
| `MarketplaceService`       | Pre-built automation solution marketplace management        |
| `KioskService`             | Public kiosk dashboard data aggregation without auth        |
| `MemoryService`            | Historical data management with retention policies          |
| `SessionManager`           | JWT token creation, validation, and session lifecycle       |

### Route Modules (14)

| Module              | Endpoints | Description                        |
| ------------------- | --------- | ---------------------------------- |
| `auth`              | 3         | Registration, login, token refresh |
| `telemetry`         | 6         | Sensor data submission and query   |
| `rules`             | 5         | Automation rule CRUD               |
| `actions`           | 4         | Manual action triggering           |
| `devices`           | 4         | IoT device registration and config |
| `alerts`            | 3         | Alert configuration and history    |
| `shadow`            | 3         | Device shadow state management     |
| `memory`            | 3         | Historical data query              |
| `marketplace`       | 4         | Solution marketplace CRUD          |
| `settings`          | 2         | System configuration               |
| `kiosk`             | 4         | Public dashboard endpoints         |
| `ai`                | 4         | AI analysis and decision endpoints |
| `zones`             | 4         | Zone management CRUD               |
| `important-actions` | 4         | Flagged/critical action tracking   |

---

## API Overview

Total: 47+ endpoints across 14 route modules.

### Core Endpoints

| Method | Endpoint                    | Auth Required | Description                            |
| ------ | --------------------------- | ------------- | -------------------------------------- |
| POST   | `/api/auth/register`        | No            | Register a new user                    |
| POST   | `/api/auth/login`           | No            | Login and receive JWT token            |
| GET    | `/api/health`               | No            | System health check                    |
| POST   | `/api/telemetry`            | Optional      | Submit sensor telemetry data           |
| GET    | `/api/telemetry`            | Optional      | Retrieve telemetry with filters        |
| POST   | `/api/rules`                | Yes (farmer/admin) | Create automation rule           |
| GET    | `/api/rules`                | Yes (farmer/admin) | List automation rules            |
| POST   | `/api/actions`              | Yes           | Trigger an action                     |
| GET    | `/api/devices`              | Optional      | List registered devices               |
| GET    | `/api/alerts`               | Optional      | List alerts with severity filtering   |
| GET    | `/api/kiosk/status`         | No            | Kiosk dashboard data                   |
| POST   | `/api/ai/analyze`           | Yes           | AI-powered condition analysis          |
| POST   | `/api/ai/decide`            | Yes           | AI decision making for actions         |
| GET    | `/api/zones`                | Optional      | List greenhouse zones                  |

For complete endpoint documentation with request/response schemas, see [API Reference](docs/api/API.md).

---

## Frontend Dashboard

The frontend is a modern Next.js 16 application with a comprehensive dashboard interface.

### Dashboard Pages

| Route                          | Description                                  |
| ------------------------------ | -------------------------------------------- |
| `/`                            | Landing page with CTA to dashboard           |
| `/dashboard`                   | Main dashboard overview with key metrics     |
| `/dashboard/sensors`           | Sensor data visualization                    |
| `/dashboard/telemetry`         | Real-time and historical telemetry data      |
| `/dashboard/devices`           | Device management and status                 |
| `/dashboard/devices/oled`      | OLED display configuration                   |
| `/dashboard/rules`             | Automation rules management                  |
| `/dashboard/actions`           | Action history and manual triggering         |
| `/dashboard/alerts`            | Alert configuration and history              |
| `/dashboard/zones`             | Zone overview and management                 |
| `/dashboard/zones/[zoneId]`    | Individual zone detail view                  |
| `/dashboard/ai`                | AI configuration and analysis results        |
| `/dashboard/marketplace`       | Solution marketplace browsing                |
| `/dashboard/marketplace/setup` | Marketplace solution installation            |
| `/dashboard/memory`            | Historical data and trends                   |
| `/dashboard/kiosk`             | Kiosk display configuration                  |
| `/dashboard/settings`          | System settings                              |
| `/dashboard/topics`            | MQTT topic browser                           |
| `/debug/mock`                  | IoT device simulator for testing             |

### Key Frontend Technologies

- **Next.js 16 App Router** with TypeScript
- **TanStack React Query** for server state management and caching
- **Recharts** for telemetry data visualization
- **Leaflet** maps for zone-based device layouts
- **Radix UI** primitives for accessible UI components
- **Tailwind CSS 4** for utility-first styling
- **Lucide React** for consistent iconography
- **Axios** for HTTP client with interceptors
- **WebSocket** for real-time data streaming

---

## MQTT Integration

The platform uses MQTT 5.0 for all device-to-backend communication.

### Topic Structure

```
greenhouse/{site}/{zone}/{sensor_type}/{node_id}
```

### Key Topics

| Topic Pattern                              | Direction     | Description                |
| ------------------------------------------ | ------------- | -------------------------- |
| `greenhouse/{site}/{zone}/temperature/+`   | Device to Server | Temperature readings    |
| `greenhouse/{site}/{zone}/humidity/+`      | Device to Server | Humidity readings       |
| `greenhouse/{site}/{zone}/soil-moisture/+` | Device to Server | Soil moisture readings |
| `greenhouse/{site}/{zone}/co2/+`           | Device to Server | CO2 level readings      |
| `actuator/{site}/{zone}/{actuator_type}`   | Server to Device | Actuator commands       |

### Payload Format

Telemetry payloads should be JSON with the following structure:

```json
{
  "value": 25.5,
  "unit": "celsius",
  "seq": 142
}
```

The backend subscribes to all MQTT topics (`#` wildcard) and automatically:
1. Parses incoming messages
2. Matches topics to registered device sensors
3. Validates and stores telemetry data
4. Triggers rule evaluation and automated actions

For detailed documentation on MQTT integration, see:
- [MQTT Upload Guide](docs/setup/MQTT_UPLOAD_README.md)
- [MQTT Quick Reference](MQTT_QUICK_REFERENCE.md)
- [MQTT Topic Catalog](MQTT_TOPIC_CATALOG_README.md)
- [MQTT All-Topics Subscription](MQTT_ALL_TOPICS_SUBSCRIPTION.md)

---

## Security

- **JWT Token Authentication** - Tokens issued on login, validated on protected routes
- **Role-Based Access Control** - Three roles: farmer, admin, kiosk with granular permissions
- **Password Security** - Bcryptjs hashing with 10 salt rounds
- **Input Validation** - Joi schemas and express-validator on all endpoints
- **CORS Configuration** - Whitelist-based origin validation with local network support
- **Session Management** - Token expiry (24h default), configurable session timeout
- **MQTT Verification** - Device-to-topic binding validation before data ingestion
- **Graceful Shutdown** - SIGTERM/SIGINT handlers for clean connection termination

---

## Testing

### Health Check

```bash
curl http://localhost:2500/health
```

### Authentication Flow

```bash
# Register a new user
curl -X POST http://localhost:2500/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "farmer@example.com",
    "password": "SecurePass123",
    "name": "Test Farmer"
  }'

# Login
curl -X POST http://localhost:2500/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "farmer@example.com",
    "password": "SecurePass123"
  }'
```

### Test Scripts

| Script                 | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `test-api.sh`          | Comprehensive API endpoint testing        |
| `verify-system.sh`     | System dependency and configuration check |
| `publish-mqtt.sh`      | Simulate MQTT device messages             |
| `test-api.sh`          | Backend API endpoint tests               |
| `backend/quick-test.sh` | Quick backend connectivity test          |

---

## Environment Configuration

### Backend (.env)

```env
# Server
PORT=2500
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Database
MONGO_URI=mongodb://localhost:27017/greenhouse-os

# MQTT
MQTT_HOST=localhost
MQTT_PORT=1883
MQTT_PROTOCOL=mqtt

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRY=24h
KIOSK_JWT_EXPIRY=8h

# Google Gemini
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.0-flash

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Feature Flags
ENABLE_KIOSK=true
ENABLE_MARKETPLACE=true
ENABLE_LLM=true
LLM_THINKING_ENABLED=true

# Telemetry
TELEMETRY_INTERVAL_MINUTES=10
TELEMETRY_RETENTION_HOURS=48
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:2500
```

---

## Phase 1 Deliverables

- 8 Core Backend Services (750+ lines of code)
- 14 API Route Modules (47+ endpoints, 660+ lines of code)
- 8 MongoDB Data Models with full Mongoose schemas and validation
- JWT Authentication with role-based access control (farmer, admin, kiosk)
- MQTT 5.0 Integration with wildcard subscription and telemetry ingestion
- Google Gemini AI Integration for intelligent decision analysis
- Event-Driven Automation Engine with configurable rules
- Action Dispatcher for IoT actuator commands via MQTT
- IoT Solution Marketplace with pre-built automation packages
- Kiosk Interface for on-site public monitoring
- Comprehensive Logging (Pino) and Error Handling
- Production-Ready Backend Infrastructure
- Next.js 16 Frontend with 15+ dashboard pages
- Docker Compose Stack with 4 services
- Deployment and Development Scripts

---

## Documentation

| Document                                              | Purpose                                 |
| ----------------------------------------------------- | --------------------------------------- |
| [Project Overview](docs/project/README.md)            | Project description, features, tech stack |
| [Setup Guide](docs/setup/SETUP.md)                    | Installation, configuration, troubleshooting |
| [API Reference](docs/api/API.md)                      | Complete endpoint documentation with examples |
| [Development Guide](docs/development/DEVELOPMENT.md)  | Architecture, coding patterns, contribution guide |
| [MQTT Upload Guide](docs/setup/MQTT_UPLOAD_README.md) | MQTT topic formats, payload schemas, examples |
| [MQTT Quick Reference](MQTT_QUICK_REFERENCE.md)       | Short MQTT topic format and usage examples |
| [MQTT Topic Catalog](MQTT_TOPIC_CATALOG_README.md)    | Complete telemetry/actuator/alert topic map |
| [MQTT All-Topics](MQTT_ALL_TOPICS_SUBSCRIPTION.md)    | Backend wildcard subscription details   |
| [MQTT Flow Diagram](MQTT_FLOW_DIAGRAM.md)             | MQTT message flow diagrams              |
| [Changelog](CHANGELOG.md)                             | Release history and version changes     |
| [Backend README](backend/README.md)                   | Backend-specific technical details      |

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make changes following the [Development Guide](docs/development/DEVELOPMENT.md)
4. Test thoroughly (run existing tests and add new ones)
5. Commit with descriptive messages
6. Push to your branch (`git push origin feature/your-feature`)
7. Open a pull request

### Development Guidelines

- Follow existing code patterns and service architecture
- Add comprehensive logging using Pino
- Validate inputs with Joi schemas
- Use the provided middleware for authentication
- Write tests for new endpoints and services
- Update API documentation for new endpoints

---

## Support

For issues or questions:

1. Check the [Setup Guide](docs/setup/SETUP.md) for installation problems
2. Review the [API Reference](docs/api/API.md) for endpoint usage
3. Consult the [Development Guide](docs/development/DEVELOPMENT.md) for technical questions
4. Run `verify-system.sh` to check system configuration
5. View backend logs: `tail -f /tmp/backend.log` or `docker compose logs -f backend`

---

## License

MIT License - See [LICENSE](LICENSE) file for details.

---

**Last Updated:** June 19, 2026
**Maintained By:** Greenhouse OS Development Team