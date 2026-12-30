# Assignment 4: Railway Ticket Booking GraphQL API

A multi-relational GraphQL API built with **Express** and **express-graphql** with GraphiQL enabled.

## Setup & Run

```bash
cd "assignment 4"
npm install
npm start
```

Open GraphiQL at: `http://localhost:4000/graphql`

## Sample Queries & Mutations

```graphql
# Search trains by route
query {
  searchTrains(source: "Mumbai", destination: "Delhi") {
    id
    trainNumber
    name
    availableSeats
  }
}

# Fetch nested booking by PNR
query {
  bookingByPNR(pnr: "PNR1001") {
    pnr
    seatClass
    status
    train {
      name
      availableSeats
    }
    passenger {
      name
      age
      bookings {
        pnr
        status
      }
    }
  }
}

# Book a ticket
mutation {
  bookTicket(input: { trainId: "1", passengerId: "2", seatClass: AC_2 }) {
    pnr
    status
    train {
      name
      availableSeats
    }
    passenger {
      name
    }
  }
}

# Cancel a ticket
mutation {
  cancelTicket(pnr: "PNR1001") {
    pnr
    status
    train {
      availableSeats
    }
  }
}
```
