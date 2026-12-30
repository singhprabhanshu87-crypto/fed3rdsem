const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
} = require('graphql');

// Sample in-memory data
const trains = [
  { id: '1', trainNumber: '12951', name: 'Mumbai Rajdhani', source: 'Mumbai', destination: 'Delhi', availableSeats: 3 },
  { id: '2', trainNumber: '12301', name: 'Howrah Rajdhani', source: 'Kolkata', destination: 'Delhi', availableSeats: 2 },
  { id: '3', trainNumber: '12002', name: 'Bhopal Shatabdi', source: 'Delhi', destination: 'Bhopal', availableSeats: 0 },
];

const passengers = [
  { id: '1', name: 'Aarav Sharma', age: 21 },
  { id: '2', name: 'Priya Verma', age: 22 },
];

const bookings = [
  { pnr: 'PNR1001', trainId: '1', passengerId: '1', seatClass: 'AC_3', status: 'CONFIRMED' },
];

// Enum: SeatClass
const SeatClassEnum = new GraphQLEnumType({
  name: 'SeatClass',
  values: {
    SLEEPER: { value: 'SLEEPER' },
    AC_3: { value: 'AC_3' },
    AC_2: { value: 'AC_2' },
  },
});

// Input Type: BookingInput
const BookingInputType = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
  },
});

// Type: Train
const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) },
  }),
});

// Type: Booking
const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(GraphQLString) },
    train: {
      type: TrainType,
      resolve: (booking) => trains.find((t) => t.id === booking.trainId),
    },
    passenger: {
      type: PassengerType,
      resolve: (booking) => passengers.find((p) => p.id === booking.passengerId),
    },
  }),
});

// Type: Passenger
const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLList(BookingType),
      resolve: (passenger) => bookings.filter((b) => b.passengerId === passenger.id),
    },
  }),
});

// Root Query
const RootQuery = new GraphQLObjectType({
  name: 'Query',
  fields: {
    searchTrains: {
      type: new GraphQLList(TrainType),
      args: {
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { source, destination }) =>
        trains.filter(
          (t) =>
            t.source.toLowerCase() === source.toLowerCase() &&
            t.destination.toLowerCase() === destination.toLowerCase()
        ),
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr === pnr);
        if (!booking) {
          throw new Error(`Booking with PNR "${pnr}" not found.`);
        }
        return booking;
      },
    },
  },
});

// Root Mutation
const RootMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    bookTicket: {
      type: BookingType,
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) },
      },
      resolve: (_, { input }) => {
        const { trainId, passengerId, seatClass } = input;
        const train = trains.find((t) => t.id === trainId);
        if (!train) {
          throw new Error(`Train with ID "${trainId}" not found.`);
        }
        if (train.availableSeats <= 0) {
          throw new Error(`No seats available on ${train.name} (${train.trainNumber}).`);
        }

        const passenger = passengers.find((p) => p.id === passengerId);
        if (!passenger) {
          throw new Error(`Passenger with ID "${passengerId}" not found.`);
        }

        train.availableSeats -= 1;
        const pnr = `PNR${1000 + bookings.length + 1}`;
        const newBooking = { pnr, trainId, passengerId, seatClass, status: 'CONFIRMED' };
        bookings.push(newBooking);
        return newBooking;
      },
    },
    cancelTicket: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr === pnr);
        if (!booking) {
          throw new Error(`Booking with PNR "${pnr}" not found.`);
        }
        if (booking.status === 'CANCELLED') {
          throw new Error(`Booking "${pnr}" is already cancelled.`);
        }

        booking.status = 'CANCELLED';
        const train = trains.find((t) => t.id === booking.trainId);
        if (train) {
          train.availableSeats += 1;
        }
        return booking;
      },
    },
  },
});

const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: RootMutation,
});

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});
