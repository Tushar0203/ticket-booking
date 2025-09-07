import { getAllSeatsService, bookUnreservedSeatsService, resetBookingService } from "../services/seatsService.js";

export const getAllSeatsController = async (req,res) => {
  try {
    const result = await getAllSeatsService();
    return res.status(result.status).json(result);
  } catch (error) {
    console.error("Error in fetching:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching seats"
    });
  }
};

export const bookUnreservedSeatsController = async (req,res) => {
  try {
    const { numberOfSeats } = req.body;
    const result = await bookUnreservedSeatsService(numberOfSeats);
    return res.status(result.status).json(result);
  } catch (error) {
    console.error("Error in booking:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while booking seats"
    });
  }
};

export const resetBookingController = async (req,res) => {
  try {
    const result = await resetBookingService();
    return res.status(result.status).json(result);
  } catch (error) {
    console.error("Error in reset:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while resetting bookings"
    });
  }
};
