import React from 'react';

const stocks = [
  { stock_name: "EFX", company_name: "Equifax Inc", price: 163.55, currency: "USD", change: "+9.03" },
  { stock_name: "IRM", company_name: "Iron Mountain Inc", price: 33.21, currency: "USD", change: "+1.42" },
  { stock_name: "NTAP", company_name: "NetApp Inc", price: 54.81, currency: "USD", change: "-6.01" },
  { stock_name: "CTL", company_name: "Centurylink Inc", price: 13.79, currency: "USD", change: "-1.37" }
];

const StockRow = ({ stock }) => {
  const isPositive = parseFloat(stock.change) > 0;
  const changeClass = isPositive ? "positive" : "negative";
  const changeSymbol = isPositive ? "▲" : "▼";

  return (
    <tr>
      <td><strong>{stock.stock_name}</strong></td>
      <td>{stock.company_name}</td>
      <td>{stock.price} {stock.currency}</td>
      <td className={changeClass}>{changeSymbol} {stock.change}%</td>
    </tr>
  );
};

function Task2() {
  return (
    <div className="task-container">
      <h1> Фондовая биржа - котировки акций</h1>
      <table>
        <thead>
          <tr>
            <th>Тикер</th>
            <th>Компания</th>
            <th>Цена</th>
            <th>Изменение</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock, index) => (
            <StockRow key={index} stock={stock} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Task2;