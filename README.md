# Real Estate Search Germany

A web application for automated search of real estate properties on ImmobilienScout24 portal based on user-specified criteria.

## Features

- Search for residential and commercial properties in German cities
- Autocomplete city selection from a pre-configured list
- Property type toggle (Residential/Commercial)
- Display search results with property links, prices, and areas
- Direct links to ImmobilienScout24 property pages
- Responsive design for mobile and desktop
- Error handling and validation

## Technology Stack

| Component | Technology |
|-----------|------------|
| Backend | Node.js + NestJS |
| Frontend | Next.js (React) |
| Data Parsing | Puppeteer |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |

## Project Structure

```
RE assist/
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── search/         # Search module (controller, service, DTOs)
│   │   ├── cities/         # Cities API endpoint
│   │   ├── data/           # Static data (German cities list)
│   │   └── main.ts         # Application entry point
│   └── package.json
├── frontend/               # Next.js frontend application
│   ├── app/               # Next.js app router pages
│   ├── components/        # React components
│   ├── lib/               # API utilities and types
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Start Backend (Port 3000)

```bash
cd backend
npm run start:dev
```

### Start Frontend (Port 3001)

```bash
cd frontend
npm run dev
```

Then open your browser and navigate to `http://localhost:3001`

## API Endpoints

### GET /api/cities
Returns a list of available German cities.

**Response:**
```json
["Berlin", "Hamburg", "München", ...]
```

### POST /api/search
Search for properties on ImmobilienScout24.

**Request Body:**
```json
{
  "city": "Berlin",
  "propertyType": "residential" | "commercial"
}
```

**Response:**
```json
{
  "results": [
    {
      "url": "https://www.immobilienscout24.de/expose/123456",
      "title": "Schöne 2-Zimmer Wohnung",
      "price": "850 €",
      "area": "65 m²",
      "address": "Berlin, Mitte"
    }
  ],
  "count": 25,
  "query": {
    "city": "Berlin",
    "propertyType": "residential"
  }
}
```

## Usage

1. Open the application at `http://localhost:3001`
2. Select a city from the dropdown list (e.g., "Berlin")
3. Choose property type: "Residential" or "Commercial"
4. Click the "Search Properties" button
5. View the list of found properties
6. Click on any property to open it on ImmobilienScout24

## Error Handling

The application handles the following error cases:

- **Empty fields**: Shows validation errors if city or property type is not selected
- **No results**: Displays a friendly message when no properties are found
- **Network errors**: Shows appropriate error messages for connection failures
- **Parsing errors**: Handles changes in website structure gracefully

## Limitations

- The application depends on the stability of ImmobilienScout24's website structure
- Changes to the website may require updates to parsing logic
- Must comply with ImmobilienScout24's terms of use
- Rate limiting is recommended to avoid excessive load on their servers

## Future Improvements

- Add filters for price range, number of rooms, and area
- Implement caching for search results
- Add pagination for large result sets
- Include property images in search results
- Add favorite/bookmark functionality
- Implement user authentication

## License

This project is for educational purposes.
