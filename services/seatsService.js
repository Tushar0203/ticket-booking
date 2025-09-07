import { prisma } from "../primsaClient.js";

export const getAllSeatsService = async () => {
  try {
    const seats = await prisma.seat.findMany({
      orderBy: {
        seatNumber: "asc"
      }
    });
    const reservedCount = await prisma.seat.count({
      where: {
        status: "RESERVED"
      }
    });
    return {
      success: true,
      seats,
      reservedCount,
      status: 200
    };
  } catch (error) {
    console.error("Error fetching seats:", error);
    return {
      success: false,
      message: "Something went wrong while fetching seats",
      status: 500
    };
  }
};

export const bookUnreservedSeatsService = async (numberOfSeats) => {
  try {
    if (!numberOfSeats || numberOfSeats<=0) 
      return {
        success: false,
        message: "Invalid number of seats",
        status: 400
      };

    const allSeats = await prisma.seat.findMany({
      orderBy: {
        seatNumber: "asc"
      }
    });
    const unreservedSeats = allSeats.filter(s=>s.status==="UNRESERVED");
    if (unreservedSeats.length<numberOfSeats) 
      return {
        success: false,
        message: "Not enough seats available",
        status: 400
      };

    const seatsPerRow = [7,7,7,7,7,7,7,7,7,7,7,3];
    const rows = [];
    let seatIndex = 0;
    seatsPerRow.forEach(count=>{
      rows.push(allSeats.slice(seatIndex,seatIndex+count));
      seatIndex += count;
    });

    const getAvailableSeats = rowSeats => 
      rowSeats.filter(seat=>seat.status==="UNRESERVED");

    let seatsToBook = [];
    let minExtraSeats = Infinity;

    for (const rowSeats of rows) {
      const available = getAvailableSeats(rowSeats);
      if (available.length>=numberOfSeats) {
        const extraSeats = available.length-numberOfSeats;
        if (extraSeats<minExtraSeats) {
          seatsToBook = available.slice(0,numberOfSeats);
          minExtraSeats = extraSeats;
        }
      }
    }

    if (seatsToBook.length===0) {
      let bestBlock = [];
      for (let start=0; start<rows.length; start++) {
        let tempSeats = [];
        let tempRemaining = numberOfSeats;
        let rowsUsed = 0;

        for (let r=start; r<rows.length && tempRemaining>0; r++) {
          const available = getAvailableSeats(rows[r]);
          if (available.length===0) break;
          const seatsFromRow = available.slice(0,tempRemaining);
          tempSeats.push(...seatsFromRow);
          tempRemaining -= seatsFromRow.length;
          rowsUsed++;
        }

        if (tempSeats.length===numberOfSeats) {
          if (bestBlock.length===0 || rowsUsed<bestBlock.length)
            bestBlock = tempSeats;
        }
      }
      if (bestBlock.length>0) seatsToBook = bestBlock;
    }

    if (seatsToBook.length===0) {
      for (let start=0; start<rows.length; start++) {
        let tempSeats = [];
        let tempRemaining = numberOfSeats;

        for (let r=start; r<rows.length && tempRemaining>0; r++) {
          const available = getAvailableSeats(rows[r]);
          if (available.length===0) break;
          const seatsFromRow = available.slice(0,tempRemaining);
          tempSeats.push(...seatsFromRow);
          tempRemaining -= seatsFromRow.length;
        }

        if (tempSeats.length===numberOfSeats) {
          seatsToBook = tempSeats;
          break;
        }
      }
    }

    if (seatsToBook.length===0) 
      seatsToBook = allSeats
        .filter(s=>s.status==="UNRESERVED")
        .slice(0,numberOfSeats);

    const seatIds = seatsToBook.map(seat=>seat.id);
    await prisma.seat.updateMany({
      where: {
        id: { in: seatIds }
      },
      data: {
        status: "RESERVED"
      }
    });

    return {
      success: true,
      message: `${numberOfSeats} seats booked successfully`,
      bookedSeats: seatIds,
      status: 200
    };
  } catch (error) {
    console.error("Error booking seats:", error);
    return {
      success: false,
      message: "Something went wrong while booking seats",
      status: 500
    };
  }
};

export const resetBookingService = async () => {
  try {
    await prisma.seat.updateMany({
      data: {
        status: "UNRESERVED"
      }
    });
    return {
      success: true,
      message: "All seats have been reset to unreserved",
      status: 200
    };
  } catch (error) {
    console.error("Error resetting seats:", error);
    return {
      success: false,
      message: "Something went wrong while resetting seats",
      status: 500
    };
  }
};
