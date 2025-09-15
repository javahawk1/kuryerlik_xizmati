const Branch = require("./branch.model")
const Admin = require("./admin.model")
const Courier = require("./courier.model")
const User = require("./user.model")
const Service = require("./service.model")
const Order = require("./order.model")
const Payment = require("./payments.model")
const OrderItem = require("./order_item.model")

Branch.hasMany(Courier, {
  foreignKey: {
    name: "branch_id",
    references: {
      model: Branch,
      key: "id"
    },
    onDelete: "SET NULL"
  },
});

Courier.belongsTo(Branch, {
  foreignKey: {
    name: "branch_id",
    references: {
      model: Branch,
      key: "id"
    },
    onDelete: "SET NULL"
  },
});

Courier.hasMany(Order, {
  foreignKey: {
    name: "courier_id",
    references: {
      model: Courier,
      key: "id"
    },
    onDelete: "SET NULL"
  },
});

Order.belongsTo(Courier, {
  foreignKey: {
    name: "courier_id",
    references: {
      model: Courier,
      key: "id"
    },
    onDelete: "SET NULL"
  },
});

Order.hasMany(OrderItem, {
  foreignKey: {
    name: "order_id",
    references: {
      model: Order,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

OrderItem.belongsTo(Order, {
  foreignKey: {
    name: "order_id",
    references: {
      model: Order,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

Order.hasMany(Payment, {
  foreignKey: {
    name: "order_id",
    references: {
      model: Order,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

Payment.belongsTo(Order, {
  foreignKey: {
    name: "order_id",
    references: {
      model: Order,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

User.hasMany(Order, {
  foreignKey: {
    name: "user_id",
    references: {
      model: User,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

Order.belongsTo(User, {
  foreignKey: {
    name: "user_id",
    references: {
      model: User,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

User.hasMany(Payment, {
  foreignKey: {
    name: "user_id",
    references: {
      model: User,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

Payment.belongsTo(User, {
  foreignKey: {
    name: "user_id",
    references: {
      model: User,
      key: "id"
    },
    onDelete: "CASCADE"
  },
});

Service.hasMany(Order, {
  foreignKey: {
    name: "service_id",
    references: {
      model: Service,
      key: "id"
    },
    onDelete: "SET NULL"
  },
});

Order.belongsTo(Service, {
  foreignKey: {
    name: "service_id",
    references: {
      model: Service,
      key: "id"
    },
    onDelete: "SET NULL"
  },
});

module.exports = {
  Branch,
  Admin,
  Courier,
  User,
  Service,
  Order,
  Payment,
  OrderItem
};
