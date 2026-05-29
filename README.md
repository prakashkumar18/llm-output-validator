# LLM Output Validator & Schema Enforcer

## Overview

A middleware layer that validates Gemini LLM outputs against predefined Zod schemas. The system automatically retries when validation fails and logs all failures for analysis.

## Features

* Gemini API Integration
* Zod Schema Validation
* Automatic Retry Logic
* Failure Logging
* Metrics Endpoint
* Structured JSON Enforcement

## Tech Stack

* Node.js
* Express.js
* Gemini API
* Zod
* Nodemon

## API Endpoints

### POST /call

Validates LLM output against schema.

Request:

{
"prompt": "Generate a profile for a software engineer"
}

### GET /metrics

Returns project metrics.

### GET /failures

Returns logged validation failures.

## Installation

npm install

npm run dev

## Project Flow

User Prompt → Gemini API → Validation → Retry (if invalid) → Valid Response

## Future Improvements

* Multiple schema registry
* Database integration
* Function calling
* Streaming validation
* Dashboard



Author
Prakash Kumar

B.Tech CSE

Sikkim Manipal Institute of Technology
