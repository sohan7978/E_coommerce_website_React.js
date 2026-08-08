import React from "react";

export default function CartItemRow({ item, onUpdateQty, onRemove }) {
  return (
    <div className="flex items-center gap-4 bg-white rounded-lg shadow-sm p-4">
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-20 object-cover rounded-md"
      />
      <div className="flex-1">
        <h4 className="font-medium text-gray-800">{item.name}</h4>
        <p className="text-sm text-gray-500">₹{item.price} each</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQty(item.id, item.qty - 1)}
          className="h-8 w-8 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-6 text-center">{item.qty}</span>
        <button
          onClick={() => onUpdateQty(item.id, item.qty + 1)}
          className="h-8 w-8 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100"
        >
          +
        </button>
      </div>

      <p className="w-20 text-right font-semibold text-gray-800">
        ₹{item.price * item.qty}
      </p>

      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500 hover:text-red-700 text-sm font-medium"
      >
        Remove
      </button>
    </div>
  );
}
