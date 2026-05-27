# Notes API

A simple REST API for managing notes built with Node.js and Express.

## Setup
1. Clone the repo
2. Run npm install
3. Run node server.js
4. Server runs on http://localhost:3000

## Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /notes | Create a note |
| GET | /notes | Get all notes |
| GET | /notes/:id | Get one note |
| PATCH | /notes/:id | Update a note |
| DELETE | /notes/:id | Delete a note |

## Example Request
POST /notes
`json
{
  "title": "My note",
  "body": "This is the content"
}