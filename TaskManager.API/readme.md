## Acknowledgments

Special thanks to the trainer (Moayyad rahhal) for providing this valuable course, and heartfelt appreciation to **EFE** organization for their efforts in delivering high-quality training.

**Tools Used:**
- **GitHub Copilot** - For development assistance and project documentation
- **Gemini** - For frontend themes and design
---
# TaskManager API

A simple yet powerful RESTful API for managing tasks, built with ASP.NET Core and SQLite.

## Overview

TaskManager API is a lightweight task management service that allows users to create, read, update, and delete tasks. Each task includes a title, priority level, and completion status. The API is designed to be easy to use and integrate with frontend applications.

## Features

- ✅ **Create Tasks** - Add new tasks with title, priority, and status
- ✅ **Read Tasks** - Retrieve all tasks or get a specific task by ID
- ✅ **Update Tasks** - Modify task details including priority and completion status
- ✅ **Delete Tasks** - Remove tasks from the system
- ✅ **Priority Levels** - Organize tasks by Low, Medium, or High priority
- ✅ **CORS Support** - Frontend-friendly API configuration for cross-origin requests

## Technology Stack

- **Framework**: ASP.NET Core (.NET 10.0)
- **Database**: SQLite
- **Architecture**: RESTful API with MVC pattern
- **ORM**: Entity Framework Core

## Project Structure

```
TaskManager.API/
├── Controllers/          # API controllers (TasksController)
├── Models/              # Data models (TaskItem)
├── Data/                # Database context (AppDbContext)
├── Migrations/          # Database migrations
├── TaskManager.Client/  # Frontend client (HTML, CSS, JS)
├── Program.cs           # Application startup configuration
├── appsettings.json     # Configuration settings
└── readme.md            # This file
```
## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get a specific task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |

## Task Model

```json
{
  "id": 1,
  "title": "Complete project",
  "priority": "High",
  "isDone": false
}
```

**Properties:**
- `id` (int) - Unique task identifier
- `title` (string) - Task description
- `priority` (string) - Priority level: "Low", "Medium", or "High"
- `isDone` (boolean) - Completion status

## Getting Started

### Prerequisites
- .NET 10.0 SDK or later
- Visual Studio Code or Visual Studio

### Running the Application

1. Navigate to the TaskManager.API directory
2. Run the application:
   ```bash
   dotnet run
   ```
3. The API will be available at `http://localhost:5000` (or as configured in launchSettings.json)

### Building

```bash
dotnet build
```

## Database

The application uses SQLite with Entity Framework Core. The database file (`tasks.db`) is automatically created on first run.

### Running Migrations

```bash
dotnet ef database update
```

## CORS Configuration

The API is configured to allow requests from any origin, making it easy to integrate with frontend applications hosted on different domains.

## Client

The project includes a basic web client in the `TaskManager.Client` folder with HTML, CSS, and JavaScript for interacting with the API.
