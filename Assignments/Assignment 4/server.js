const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();
const PORT = process.env.PORT || 4000;

// 1. GraphQL Schema Definition
const schema = buildSchema(`
  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  enum BookingStatus {
    CONFIRMED
    CANCELLED
  }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: ID!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: BookingStatus!
  }

  input BookingInput {
    trainId: ID!
    passengerId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: ID!): Booking
    trains: [Train!]!
    passengers: [Passenger!]!
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: ID!): Booking!
  }
`);

// 2. In-Memory Data Store
const trains = [
  {
    id: "1",
    trainNumber: "12004",
    name: "Lucknow Swarna Shatabdi",
    source: "New Delhi",
    destination: "Lucknow",
    availableSeats: 18,
  },
  {
    id: "2",
    trainNumber: "12430",
    name: "New Delhi Rajdhani",
    source: "New Delhi",
    destination: "Lucknow",
    availableSeats: 2,
  },
  {
    id: "3",
    trainNumber: "12556",
    name: "Gorakhdham Express",
    source: "Ghaziabad",
    destination: "Lucknow",
    availableSeats: 0,
  },
];

const passengers = [
  { id: "101", name: "Krish Patel", age: 19 },
  { id: "102", name: "Aarav Sharma", age: 24 },
];

const bookings = [
  {
    pnr: "PNR849201",
    trainId: "1",
    passengerId: "101",
    seatClass: "AC_3",
    status: "CONFIRMED",
  },
];

let pnrCounter = 100000;

function generatePNR() {
  pnrCounter += 1;
  return `PNR${Date.now().toString().slice(-4)}${pnrCounter}`;
}

function hydrateBooking(booking) {
  if (!booking) return null;
  const train = trains.find((t) => t.id === booking.trainId);
  const passenger = passengers.find((p) => p.id === booking.passengerId);

  return {
    pnr: booking.pnr,
    seatClass: booking.seatClass,
    status: booking.status,
    train,
    passenger: passenger
      ? {
          ...passenger,
          bookings: () =>
            bookings
              .filter((b) => b.passengerId === passenger.id)
              .map((b) => hydrateBooking(b)),
        }
      : null,
  };
}

// 3. Root Resolvers
const root = {
  trains: () => trains,

  passengers: () =>
    passengers.map((p) => ({
      ...p,
      bookings: () =>
        bookings
          .filter((b) => b.passengerId === p.id)
          .map((b) => hydrateBooking(b)),
    })),

  searchTrains: ({ source, destination }) => {
    const src = source.trim().toLowerCase();
    const dst = destination.trim().toLowerCase();
    return trains.filter(
      (t) =>
        t.source.toLowerCase() === src && t.destination.toLowerCase() === dst
    );
  },

  bookingByPNR: ({ pnr }) => {
    const booking = bookings.find(
      (b) => b.pnr.toLowerCase() === String(pnr).trim().toLowerCase()
    );
    if (!booking) {
      throw new Error(`Booking with PNR '${pnr}' not found.`);
    }
    return hydrateBooking(booking);
  },

  bookTicket: ({ input }) => {
    const { trainId, passengerId, seatClass } = input;

    const train = trains.find((t) => t.id === String(trainId));
    if (!train) {
      throw new Error(`Train with ID '${trainId}' not found.`);
    }

    const passenger = passengers.find((p) => p.id === String(passengerId));
    if (!passenger) {
      throw new Error(`Passenger with ID '${passengerId}' not found.`);
    }

    if (train.availableSeats <= 0) {
      throw new Error(
        `No seats available on ${train.name} (${train.trainNumber}).`
      );
    }

    // Deduct seat & create booking
    train.availableSeats -= 1;

    const newBooking = {
      pnr: generatePNR(),
      trainId: train.id,
      passengerId: passenger.id,
      seatClass,
      status: "CONFIRMED",
    };

    bookings.push(newBooking);
    return hydrateBooking(newBooking);
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find(
      (b) => b.pnr.toLowerCase() === String(pnr).trim().toLowerCase()
    );
    if (!booking) {
      throw new Error(`Booking with PNR '${pnr}' not found.`);
    }

    if (booking.status === "CANCELLED") {
      throw new Error(`Booking '${booking.pnr}' is already cancelled.`);
    }

    booking.status = "CANCELLED";

    const train = trains.find((t) => t.id === booking.trainId);
    if (train) {
      train.availableSeats += 1;
    }

    return hydrateBooking(booking);
  },
};

// 4. Mount GraphQL Endpoint with GraphiQL
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
    customFormatErrorFn: (err) => ({
      message: err.message,
      locations: err.locations,
      path: err.path,
    }),
  })
);

app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});