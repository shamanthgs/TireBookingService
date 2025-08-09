# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a tire booking service for Costco tire appointments, implemented as an AWS Lambda function. The service fetches available appointment slots from Costco's tire appointment API for the next 7 days.

## Technology Stack

- **Runtime**: Node.js (ES6 modules)
- **Main Dependencies**: 
  - `axios` for HTTP requests
- **Deployment**: AWS Lambda (serverless)
- **API Target**: Costco Tire Appointments API

## Architecture

The project consists of two main files:

- `index.js`: AWS Lambda handler entry point that exports the main handler function
- `costco-tire-booking.js`: Core business logic containing:
  - `getCostcoTireBooking()`: Main function to fetch tire booking slots
  - `nextSevenDays()`: Utility to generate date range for the next 7 days
  - `buildRequestForDate()`: Constructs API URLs with date parameters

## Development Commands

```bash
# Install dependencies
npm install

# No build step required (plain Node.js)
# No test framework configured
# No linting configured
```

## Key Implementation Notes

- The service queries `https://www.costcotireappointments.com/api/v1/locations` with date range parameters
- Date formatting follows the pattern: `YYYY-M-D'T'HH:mm` (e.g., "2024-1-15T00:00")
- The Lambda handler currently returns a placeholder response and doesn't integrate with the Costco booking logic
- The `getCostcoTireBooking` function in `costco-tire-booking.js` has incomplete implementation (references undefined `api` variable on line 31)

## Deployment

This is designed as an AWS Lambda function. Deploy using AWS CLI, SAM, or your preferred serverless deployment tool.