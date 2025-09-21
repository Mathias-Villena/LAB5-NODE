const TicketService = require("../services/TicketService");
const ticketService = new TicketService();

exports.create = (req, res) => {
  const ticket = ticketService.createTicket(req.body);
  res.status(201).json(ticket);
};

exports.list = (req, res, next) => {
  try {
    const { page = 1, limit = 5 } = req.query;
    const tickets = ticketService.list();
    const start = (parseInt(page) - 1) * parseInt(limit);
    const end = start + parseInt(limit);
    const paginated = tickets.slice(start, end);
    res.json({
      page: parseInt(page),
      limit: parseInt(limit),
      total: tickets.length,
      tickets: paginated
    });
  } catch (err) {
    next(err);
  }
};

exports.assign = (req, res) => {
  const { id } = req.params;
  const { user } = req.body;
  const ticket = ticketService.assignTicket(id, user);
  if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
  res.status(200).json(ticket);
};

exports.changeStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const ticket = ticketService.changeStatus(id, status);
  if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
  res.status(200).json(ticket);
};

exports.delete = (req, res) => {
  try {
    ticketService.deleteTicket(req.params.id);
    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
}

// Asegúrate de definir notificationService si lo usas aquí
const NotificationService = require("../services/NotificationService");
const notificationService = new NotificationService();

exports.getNotificationsByTicket = (req, res, next) => {
  try {
    const { id } = req.params;
    const notifications = notificationService.findByTicketId(id);
    res.json(notifications);
  } catch (err) {
    next(err);
  }
};